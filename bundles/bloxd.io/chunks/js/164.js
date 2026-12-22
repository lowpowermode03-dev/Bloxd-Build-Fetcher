/*! For license information please see n07lhx.164.4a914372.chunk.js.LICENSE.txt */
export const id = 164;
export const ids = [164];
export const modules = {
  9510: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      Graph: () => tk,
      debug: () => uG,
      default: () => aG,
      graphlib: () => ck,
      layout: () => XG,
      util: () => DG,
      version: () => xm
    });
    var Qk = Object.defineProperty,
      hk = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? Qk(kk, mk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gk
      }) : kk[mk] = Gk)(kk, "symbol" != typeof mk ? mk + "" : mk, Gk),
      ck = {};
    ((kk, mk) => {
      for (var Gk in mk) Qk(kk, Gk, {
        get: mk[Gk],
        enumerable: !0
      })
    })(ck, {
      Graph: () => tk,
      alg: () => gk
    });
    var xk = Object.defineProperty,
      Hk = (kk, mk) => {
        for (var Gk in mk) xk(kk, Gk, {
          get: mk[Gk],
          enumerable: !0
        })
      },
      Jk = class {
        constructor(kk) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, kk && (this._isDirected = !("directed" in kk) || kk.directed, this._isMultigraph = "multigraph" in kk && kk.multigraph, this._isCompound = "compound" in kk && kk.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(kk) {
          return this._label = kk, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(kk) {
          return this._defaultNodeLabelFn = "function" != typeof kk ? () => kk : kk, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((kk => 0 === Object.keys(this._in[kk]).length))
        }
        sinks() {
          return this.nodes().filter((kk => 0 === Object.keys(this._out[kk]).length))
        }
        setNodes(kk, mk) {
          return kk.forEach((kk => {
            void 0 !== mk ? this.setNode(kk, mk) : this.setNode(kk)
          })), this
        }
        setNode(kk, mk) {
          return kk in this._nodes ? (arguments.length > 1 && (this._nodes[kk] = mk), this) : (this._nodes[kk] = arguments.length > 1 ? mk : this._defaultNodeLabelFn(kk), this._isCompound && (this._parent[kk] = "\0", this._children[kk] = {}, this._children["\0"][kk] = !0), this._in[kk] = {}, this._preds[kk] = {}, this._out[kk] = {}, this._sucs[kk] = {}, ++this._nodeCount, this)
        }
        node(kk) {
          return this._nodes[kk]
        }
        hasNode(kk) {
          return kk in this._nodes
        }
        removeNode(kk) {
          if (kk in this._nodes) {
            let mk = kk => this.removeEdge(this._edgeObjs[kk]);
            delete this._nodes[kk], this._isCompound && (this._removeFromParentsChildList(kk), delete this._parent[kk], this.children(kk).forEach((kk => {
              this.setParent(kk)
            })), delete this._children[kk]), Object.keys(this._in[kk]).forEach(mk), delete this._in[kk], delete this._preds[kk], Object.keys(this._out[kk]).forEach(mk), delete this._out[kk], delete this._sucs[kk], --this._nodeCount
          }
          return this
        }
        setParent(kk, mk) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === mk) mk = "\0";
          else {
            for (let Gk = mk += ""; void 0 !== Gk; Gk = this.parent(Gk))
              if (Gk === kk) throw new Error("Setting " + mk + " as parent of " + kk + " would create a cycle");
            this.setNode(mk)
          }
          return this.setNode(kk), this._removeFromParentsChildList(kk), this._parent[kk] = mk, this._children[mk][kk] = !0, this
        }
        parent(kk) {
          if (this._isCompound) {
            let mk = this._parent[kk];
            if ("\0" !== mk) return mk
          }
        }
        children() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let mk = this._children[kk];
            if (mk) return Object.keys(mk)
          } else {
            if ("\0" === kk) return this.nodes();
            if (this.hasNode(kk)) return []
          }
          return []
        }
        predecessors(kk) {
          let mk = this._preds[kk];
          if (mk) return Object.keys(mk)
        }
        successors(kk) {
          let mk = this._sucs[kk];
          if (mk) return Object.keys(mk)
        }
        neighbors(kk) {
          let mk = this.predecessors(kk);
          if (mk) {
            let Gk = new Set(mk),
              Qk = this.successors(kk);
            if (Qk)
              for (let kk of Qk) Gk.add(kk);
            return Array.from(Gk.values())
          }
        }
        isLeaf(kk) {
          var mk;
          let Gk;
          return Gk = this.isDirected() ? this.successors(kk) : this.neighbors(kk), 0 === (null != (mk = null == Gk ? void 0 : Gk.length) ? mk : 0)
        }
        filterNodes(kk) {
          let mk = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          mk.setGraph(this.graph()), Object.entries(this._nodes).forEach((Gk => {
            let [Qk, hk] = Gk;
            kk(Qk) && mk.setNode(Qk, hk)
          })), Object.values(this._edgeObjs).forEach((kk => {
            mk.hasNode(kk.v) && mk.hasNode(kk.w) && mk.setEdge(kk, this.edge(kk))
          }));
          let Gk = {},
            Qk = kk => {
              let hk = this.parent(kk);
              return !hk || mk.hasNode(hk) ? (Gk[kk] = hk, hk) : hk in Gk ? Gk[hk] : Qk(hk)
            };
          return this._isCompound && mk.nodes().forEach((kk => mk.setParent(kk, Qk(kk)))), mk
        }
        setDefaultEdgeLabel(kk) {
          return this._defaultEdgeLabelFn = "function" != typeof kk ? () => kk : kk, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(kk, mk) {
          return kk.reduce(((kk, Gk) => (void 0 !== mk ? this.setEdge(kk, Gk, mk) : this.setEdge(kk, Gk), Gk))), this
        }
        setEdge(kk, mk, Gk, Qk) {
          let hk, ck, xk, Hk, Jk = !1;
          "object" == typeof kk && null !== kk && "v" in kk ? (hk = kk.v, ck = kk.w, xk = kk.name, 2 === arguments.length && (Hk = mk, Jk = !0)) : (hk = kk, ck = mk, xk = Qk, arguments.length > 2 && (Hk = Gk, Jk = !0)), hk = "" + hk, ck = "" + ck, void 0 !== xk && (xk = "" + xk);
          let Zk = jk(this._isDirected, hk, ck, xk);
          if (Zk in this._edgeLabels) return Jk && (this._edgeLabels[Zk] = Hk), this;
          if (void 0 !== xk && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(hk), this.setNode(ck), this._edgeLabels[Zk] = Jk ? Hk : this._defaultEdgeLabelFn(hk, ck, xk);
          let Mk = function(kk, mk, Gk, Qk) {
            let hk = "" + mk,
              ck = "" + Gk;
            if (!kk && hk > ck) {
              let kk = hk;
              hk = ck, ck = kk
            }
            let xk = {
              v: hk,
              w: ck
            };
            return Qk && (xk.name = Qk), xk
          }(this._isDirected, hk, ck, xk);
          return hk = Mk.v, ck = Mk.w, Object.freeze(Mk), this._edgeObjs[Zk] = Mk, dk(this._preds[ck], hk), dk(this._sucs[hk], ck), this._in[ck][Zk] = Mk, this._out[hk][Zk] = Mk, this._edgeCount++, this
        }
        edge(kk, mk, Gk) {
          let Qk = 1 === arguments.length ? Mk(this._isDirected, kk) : jk(this._isDirected, kk, mk, Gk);
          return this._edgeLabels[Qk]
        }
        edgeAsObj(kk, mk, Gk) {
          let Qk = 1 === arguments.length ? this.edge(kk) : this.edge(kk, mk, Gk);
          return "object" != typeof Qk || null === Qk ? {
            label: Qk
          } : Qk
        }
        hasEdge(kk, mk, Gk) {
          return (1 === arguments.length ? Mk(this._isDirected, kk) : jk(this._isDirected, kk, mk, Gk)) in this._edgeLabels
        }
        removeEdge(kk, mk, Gk) {
          let Qk = 1 === arguments.length ? Mk(this._isDirected, kk) : jk(this._isDirected, kk, mk, Gk),
            hk = this._edgeObjs[Qk];
          if (hk) {
            let kk = hk.v,
              mk = hk.w;
            delete this._edgeLabels[Qk], delete this._edgeObjs[Qk], Zk(this._preds[mk], kk), Zk(this._sucs[kk], mk), delete this._in[mk][Qk], delete this._out[kk][Qk], this._edgeCount--
          }
          return this
        }
        inEdges(kk, mk) {
          return this.isDirected() ? this.filterEdges(this._in[kk], kk, mk) : this.nodeEdges(kk, mk)
        }
        outEdges(kk, mk) {
          return this.isDirected() ? this.filterEdges(this._out[kk], kk, mk) : this.nodeEdges(kk, mk)
        }
        nodeEdges(kk, mk) {
          if (kk in this._nodes) return this.filterEdges({
            ...this._in[kk],
            ...this._out[kk]
          }, kk, mk)
        }
        _removeFromParentsChildList(kk) {
          delete this._children[this._parent[kk]][kk]
        }
        filterEdges(kk, mk, Gk) {
          if (!kk) return;
          let Qk = Object.values(kk);
          return Gk ? Qk.filter((kk => kk.v === mk && kk.w === Gk || kk.v === Gk && kk.w === mk)) : Qk
        }
      };

    function dk(kk, mk) {
      kk[mk] ? kk[mk]++ : kk[mk] = 1
    }

    function Zk(kk, mk) {
      void 0 !== kk[mk] && !--kk[mk] && delete kk[mk]
    }

    function jk(kk, mk, Gk, Qk) {
      let hk = "" + mk,
        ck = "" + Gk;
      if (!kk && hk > ck) {
        let kk = hk;
        hk = ck, ck = kk
      }
      return hk + "\x01" + ck + "\x01" + (void 0 === Qk ? "\0" : Qk)
    }

    function Mk(kk, mk) {
      return jk(kk, mk.v, mk.w, mk.name)
    }

    function nk(kk) {
      let mk = {
          options: {
            directed: kk.isDirected(),
            multigraph: kk.isMultigraph(),
            compound: kk.isCompound()
          },
          nodes: ek(kk),
          edges: Xk(kk)
        },
        Gk = kk.graph();
      return void 0 !== Gk && (mk.value = structuredClone(Gk)), mk
    }

    function ek(kk) {
      return kk.nodes().map((mk => {
        let Gk = kk.node(mk),
          Qk = kk.parent(mk),
          hk = {
            v: mk
          };
        return void 0 !== Gk && (hk.value = Gk), void 0 !== Qk && (hk.parent = Qk), hk
      }))
    }

    function Xk(kk) {
      return kk.edges().map((mk => {
        let Gk = kk.edge(mk),
          Qk = {
            v: mk.v,
            w: mk.w
          };
        return void 0 !== mk.name && (Qk.name = mk.name), void 0 !== Gk && (Qk.value = Gk), Qk
      }))
    }

    function Uk(kk) {
      let mk = new Jk(kk.options);
      return void 0 !== kk.value && mk.setGraph(kk.value), kk.nodes.forEach((kk => {
        mk.setNode(kk.v, kk.value), kk.parent && mk.setParent(kk.v, kk.parent)
      })), kk.edges.forEach((kk => {
        mk.setEdge({
          v: kk.v,
          w: kk.w,
          name: kk.name
        }, kk.value)
      })), mk
    }
    Hk({}, {
      read: () => Uk,
      write: () => nk
    });
    var gk = {};
    Hk(gk, {
      CycleException: () => Sk,
      bellmanFord: () => pk,
      components: () => qk,
      dijkstra: () => Pk,
      dijkstraAll: () => Lk,
      findCycles: () => Ik,
      floydWarshall: () => vk,
      isAcyclic: () => Dk,
      postorder: () => Yk,
      preorder: () => Ok,
      prim: () => Kk,
      shortestPaths: () => bk,
      tarjan: () => ik,
      topsort: () => uk
    });
    var lk = () => 1;

    function pk(kk, mk, Gk, Qk) {
      return function(kk, mk, Gk, Qk) {
        let hk, ck = {},
          xk = 0,
          Hk = kk.nodes(),
          Jk = function(kk) {
            let mk = ck[kk.v],
              Qk = ck[kk.w];
            if (!mk || !Qk) return;
            let xk = Gk(kk);
            mk.distance + xk < Qk.distance && (ck[kk.w] = {
              distance: mk.distance + xk,
              predecessor: kk.v
            }, hk = !0)
          },
          dk = function() {
            Hk.forEach((function(kk) {
              Qk(kk).forEach((function(mk) {
                let Gk = mk.v === kk ? mk.v : mk.w,
                  Qk = Gk === mk.v ? mk.w : mk.v;
                Jk({
                  v: Gk,
                  w: Qk
                })
              }))
            }))
          };
        Hk.forEach((function(kk) {
          let Gk = kk === mk ? 0 : Number.POSITIVE_INFINITY;
          ck[kk] = {
            distance: Gk,
            predecessor: ""
          }
        }));
        let Zk = Hk.length;
        for (let jk = 1; jk < Zk && (hk = !1, xk++, dk(), hk); jk++);
        if (xk === Zk - 1 && (hk = !1, dk(), hk)) throw new Error("The graph contains a negative weight cycle");
        return ck
      }(kk, String(mk), Gk || lk, Qk || function(mk) {
        var Gk;
        return null != (Gk = kk.outEdges(mk)) ? Gk : []
      })
    }

    function qk(kk) {
      let mk, Gk = {},
        Qk = [];

      function hk(Qk) {
        var ck, xk;
        Qk in Gk || (Gk[Qk] = !0, mk.push(Qk), null == (ck = kk.successors(Qk)) || ck.forEach(hk), null == (xk = kk.predecessors(Qk)) || xk.forEach(hk))
      }
      return kk.nodes().forEach((function(kk) {
        mk = [], hk(kk), mk.length && Qk.push(mk)
      })), Qk
    }
    var Ck = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((kk => kk.key))
        }
        has(kk) {
          return kk in this._keyIndices
        }
        priority(kk) {
          let mk = this._keyIndices[kk];
          if (void 0 !== mk) return this._arr[mk].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(kk, mk) {
          let Gk = this._keyIndices,
            Qk = String(kk);
          if (!(Qk in Gk)) {
            let kk = this._arr,
              hk = kk.length;
            return Gk[Qk] = hk, kk.push({
              key: Qk,
              priority: mk
            }), this._decrease(hk), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let kk = this._arr.pop();
          return delete this._keyIndices[kk.key], this._heapify(0), kk.key
        }
        decrease(kk, mk) {
          let Gk = this._keyIndices[kk];
          if (void 0 === Gk) throw new Error(`Key not found: ${kk}`);
          let Qk = this._arr[Gk].priority;
          if (mk > Qk) throw new Error(`New priority is greater than current priority. Key: ${kk} Old: ${Qk} New: ${mk}`);
          this._arr[Gk].priority = mk, this._decrease(Gk)
        }
        _heapify(kk) {
          let mk = this._arr,
            Gk = 2 * kk,
            Qk = Gk + 1,
            hk = kk;
          Gk < mk.length && (hk = mk[Gk].priority < mk[hk].priority ? Gk : hk, Qk < mk.length && (hk = mk[Qk].priority < mk[hk].priority ? Qk : hk), hk !== kk && (this._swap(kk, hk), this._heapify(hk)))
        }
        _decrease(kk) {
          let mk, Gk = this._arr,
            Qk = Gk[kk].priority;
          for (; 0 !== kk && (mk = kk >> 1, !(Gk[mk].priority < Qk));) this._swap(kk, mk), kk = mk
        }
        _swap(kk, mk) {
          let Gk = this._arr,
            Qk = this._keyIndices,
            hk = Gk[kk],
            ck = Gk[mk];
          Gk[kk] = ck, Gk[mk] = hk, Qk[ck.key] = kk, Qk[hk.key] = mk
        }
      },
      Rk = () => 1;

    function Pk(kk, mk, Gk, Qk) {
      return function(kk, mk, Gk, Qk) {
        let hk, ck, xk = {},
          Hk = new Ck,
          Jk = function(kk) {
            let mk = kk.v !== hk ? kk.v : kk.w,
              Qk = xk[mk];
            if (!Qk) return;
            let Jk = Gk(kk),
              dk = ck.distance + Jk;
            if (Jk < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + kk + " Weight: " + Jk);
            dk < Qk.distance && (Qk.distance = dk, Qk.predecessor = hk, Hk.decrease(mk, dk))
          };
        for (kk.nodes().forEach((function(kk) {
            let Gk = kk === mk ? 0 : Number.POSITIVE_INFINITY;
            xk[kk] = {
              distance: Gk,
              predecessor: ""
            }, Hk.add(kk, Gk)
          })); Hk.size() > 0;) {
          hk = Hk.removeMin();
          let kk = xk[hk];
          if (!kk || kk.distance === Number.POSITIVE_INFINITY) break;
          ck = kk, Qk(hk).forEach(Jk)
        }
        return xk
      }(kk, String(mk), Gk || Rk, Qk || function(mk) {
        var Gk;
        return null != (Gk = kk.outEdges(mk)) ? Gk : []
      })
    }

    function Lk(kk, mk, Gk) {
      return kk.nodes().reduce((function(Qk, hk) {
        return Qk[hk] = Pk(kk, hk, mk, Gk), Qk
      }), {})
    }

    function ik(kk) {
      let mk = 0,
        Gk = [],
        Qk = {},
        hk = [];

      function ck(xk) {
        var Hk;
        let Jk = Qk[xk] = {
          onStack: !0,
          lowlink: mk,
          index: mk++
        };
        if (Gk.push(xk), null == (Hk = kk.successors(xk)) || Hk.forEach((function(kk) {
            if (kk in Qk) {
              let mk = Qk[kk];
              null != mk && mk.onStack && (Jk.lowlink = Math.min(Jk.lowlink, mk.index))
            } else {
              ck(kk);
              let mk = Qk[kk];
              mk && (Jk.lowlink = Math.min(Jk.lowlink, mk.lowlink))
            }
          })), Jk.lowlink === Jk.index) {
          let kk, mk = [];
          do {
            kk = Gk.pop();
            let hk = Qk[kk];
            hk && (hk.onStack = !1), mk.push(kk)
          } while (xk !== kk);
          hk.push(mk)
        }
      }
      return kk.nodes().forEach((function(kk) {
        kk in Qk || ck(kk)
      })), hk
    }

    function Ik(kk) {
      return ik(kk).filter((function(mk) {
        var Gk;
        let Qk = mk[0];
        return !!Qk && (mk.length > 1 || 1 === mk.length && (null != (Gk = kk.outEdges(Qk, Qk)) ? Gk : []).length > 0)
      }))
    }
    var Tk = () => 1;

    function vk(kk, mk, Gk) {
      return function(kk, mk, Gk) {
        let Qk = {},
          hk = kk.nodes();
        return hk.forEach((function(kk) {
          let ck = {};
          Qk[kk] = ck, ck[kk] = {
            distance: 0,
            predecessor: ""
          }, hk.forEach((function(mk) {
            kk !== mk && (ck[mk] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Gk(kk).forEach((function(Gk) {
            let Qk = Gk.v === kk ? Gk.w : Gk.v,
              hk = mk(Gk);
            ck[Qk] = {
              distance: hk,
              predecessor: kk
            }
          }))
        })), hk.forEach((function(kk) {
          let mk = Qk[kk];
          mk && hk.forEach((function(Gk) {
            let ck = Qk[Gk];
            ck && hk.forEach((function(Gk) {
              let Qk = ck[kk],
                hk = mk[Gk],
                xk = ck[Gk];
              if (Qk && hk && xk) {
                let kk = Qk.distance + hk.distance;
                kk < xk.distance && (xk.distance = kk, xk.predecessor = hk.predecessor)
              }
            }))
          }))
        })), Qk
      }(kk, mk || Tk, Gk || function(mk) {
        var Gk;
        return null != (Gk = kk.outEdges(mk)) ? Gk : []
      })
    }
    var Sk = class extends Error {
      constructor(kk) {
        super(kk), this.name = "CycleException"
      }
    };

    function uk(kk) {
      let mk = {},
        Gk = {},
        Qk = [];
      if (kk.sinks().forEach((function hk(ck) {
          var xk;
          if (ck in Gk) throw new Sk;
          ck in mk || (Gk[ck] = !0, mk[ck] = !0, null == (xk = kk.predecessors(ck)) || xk.forEach(hk), delete Gk[ck], Qk.push(ck))
        })), Object.keys(mk).length !== kk.nodeCount()) throw new Sk;
      return Qk
    }

    function Dk(kk) {
      try {
        uk(kk)
      } catch (mk) {
        if (mk instanceof Sk) return !1;
        throw mk
      }
      return !0
    }

    function ak(kk, mk, Gk, Qk, hk) {
      Array.isArray(mk) || (mk = [mk]);
      let ck = mk => {
          var Gk;
          return null != (Gk = kk.isDirected() ? kk.successors(mk) : kk.neighbors(mk)) ? Gk : []
        },
        xk = {};
      return mk.forEach((function(mk) {
        if (!kk.hasNode(mk)) throw new Error("Graph does not have node: " + mk);
        hk = wk(kk, mk, "post" === Gk, xk, ck, Qk, hk)
      })), hk
    }

    function wk(kk, mk, Gk, Qk, hk, ck, xk) {
      return mk in Qk || (Qk[mk] = !0, Gk || (xk = ck(xk, mk)), hk(mk).forEach((function(mk) {
        xk = wk(kk, mk, Gk, Qk, hk, ck, xk)
      })), Gk && (xk = ck(xk, mk))), xk
    }

    function Ek(kk, mk, Gk) {
      return ak(kk, mk, Gk, (function(kk, mk) {
        return kk.push(mk), kk
      }), [])
    }

    function Yk(kk, mk) {
      return Ek(kk, mk, "post")
    }

    function Ok(kk, mk) {
      return Ek(kk, mk, "pre")
    }

    function Kk(kk, mk) {
      var Gk;
      let Qk, hk = new Jk,
        ck = {},
        xk = new Ck;

      function Hk(kk) {
        let Gk = kk.v === Qk ? kk.w : kk.v,
          hk = xk.priority(Gk);
        if (void 0 !== hk) {
          let Hk = mk(kk);
          Hk < hk && (ck[Gk] = Qk, xk.decrease(Gk, Hk))
        }
      }
      if (0 === kk.nodeCount()) return hk;
      kk.nodes().forEach((function(kk) {
        xk.add(kk, Number.POSITIVE_INFINITY), hk.setNode(kk)
      }));
      let dk = kk.nodes()[0];
      void 0 !== dk && xk.decrease(dk, 0);
      let Zk = !1;
      for (; xk.size() > 0;) {
        if (Qk = xk.removeMin(), Qk in ck) hk.setEdge(Qk, ck[Qk]);
        else {
          if (Zk) throw new Error("Input graph is not connected: " + kk);
          Zk = !0
        }
        null == (Gk = kk.nodeEdges(Qk)) || Gk.forEach(Hk)
      }
      return hk
    }

    function bk(kk, mk, Gk, Qk) {
      return function(kk, mk, Gk, Qk) {
        if (void 0 === Gk) return Pk(kk, mk, Gk, Qk);
        let hk = !1,
          ck = kk.nodes();
        for (let xk = 0; xk < ck.length; xk++) {
          let Hk = ck[xk];
          if (void 0 === Hk) continue;
          let Jk = Qk(Hk);
          for (let kk = 0; kk < Jk.length; kk++) {
            let mk = Jk[kk];
            if (!mk) continue;
            let Qk = mk.v === Hk ? mk.v : mk.w;
            Gk({
              v: Qk,
              w: Qk === mk.v ? mk.w : mk.v
            }) < 0 && (hk = !0)
          }
          if (hk) return pk(kk, mk, Gk, Qk)
        }
        return Pk(kk, mk, Gk, Qk)
      }(kk, mk, Gk, null != Qk ? Qk : mk => {
        var Gk;
        return null != (Gk = kk.outEdges(mk)) ? Gk : []
      })
    }
    var tk = Jk;

    function Bk(kk, mk, Gk, Qk) {
      let hk = Qk;
      for (; kk.hasNode(hk);) hk = km(Qk);
      return Gk.dummy = mk, kk.setNode(hk, Gk), hk
    }

    function Nk(kk) {
      let mk = new tk({
        multigraph: kk.isMultigraph()
      }).setGraph(kk.graph());
      return kk.nodes().forEach((Gk => {
        kk.children(Gk).length || mk.setNode(Gk, kk.node(Gk))
      })), kk.edges().forEach((Gk => {
        mk.setEdge(Gk, kk.edge(Gk))
      })), mk
    }

    function Wk(kk, mk) {
      let Gk, Qk, hk = kk.x,
        ck = kk.y,
        xk = mk.x - hk,
        Hk = mk.y - ck,
        Jk = kk.width / 2,
        dk = kk.height / 2;
      if (!xk && !Hk) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Hk) * Jk > Math.abs(xk) * dk ? (Hk < 0 && (dk = -dk), Gk = dk * xk / Hk, Qk = dk) : (xk < 0 && (Jk = -Jk), Gk = Jk, Qk = Jk * Hk / xk), {
        x: hk + Gk,
        y: ck + Qk
      }
    }

    function Vk(kk) {
      let mk = mm(Fk(kk) + 1).map((() => []));
      return kk.nodes().forEach((Gk => {
        let Qk = kk.node(Gk),
          hk = Qk.rank;
        void 0 !== hk && (mk[hk] || (mk[hk] = []), mk[hk][Qk.order] = Gk)
      })), mk
    }

    function zk(kk, mk, Gk, Qk) {
      let hk = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (hk.rank = Gk, hk.order = Qk), Bk(kk, "border", hk, mk)
    }
    var Ak = 65535;

    function yk(kk, mk) {
      if (mk.length > Ak) {
        let Gk = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ak,
            Gk = [];
          for (let Qk = 0; Qk < kk.length; Qk += mk) {
            let hk = kk.slice(Qk, Qk + mk);
            Gk.push(hk)
          }
          return Gk
        }(mk);
        return kk(...Gk.map((mk => kk(...mk))))
      }
      return kk(...mk)
    }

    function Fk(kk) {
      let mk = kk.nodes().map((mk => {
        let Gk = kk.node(mk).rank;
        return void 0 === Gk ? Number.MIN_VALUE : Gk
      }));
      return yk(Math.max, mk)
    }

    function fk(kk, mk) {
      let Gk = Date.now();
      try {
        return mk()
      } finally {
        console.log(kk + " time: " + (Date.now() - Gk) + "ms")
      }
    }

    function rk(kk, mk) {
      return mk()
    }
    var sk = 0;

    function km(kk) {
      return kk + "" + ++sk
    }

    function mm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == mk && (mk = kk, kk = 0);
      let Qk = kk => kk < mk;
      Gk < 0 && (Qk = kk => mk < kk);
      let hk = [];
      for (let ck = kk; Qk(ck); ck += Gk) hk.push(ck);
      return hk
    }

    function Gm(kk, mk) {
      let Gk = {};
      for (let Qk of mk) void 0 !== kk[Qk] && (Gk[Qk] = kk[Qk]);
      return Gk
    }

    function Qm(kk, mk) {
      let Gk;
      return Gk = "string" == typeof mk ? kk => kk[mk] : mk, Object.entries(kk).reduce(((kk, mk) => {
        let [Qk, hk] = mk;
        return kk[Qk] = Gk(hk, Qk), kk
      }), {})
    }
    var hm = "\0";

    function cm(kk, mk, Gk) {
      var Qk, hk, ck, xk, Hk, Jk;
      if (!(kk && mk && Gk && "edge" === mk.dummy && "edge" === Gk.dummy && mk.edgeObj && Gk.edgeObj && kk[mk.edgeObj.v] && kk[Gk.edgeObj.v] && kk[mk.edgeObj.w] && kk[Gk.edgeObj.w])) return 0;
      let dk = !0;
      mk.edgeObj.w === Gk.edgeObj.w && (dk = !1);
      let Zk = dk ? null != (hk = null == (Qk = kk[mk.edgeObj.v]) ? void 0 : Qk.rank) ? hk : NaN : null != (xk = null == (ck = kk[mk.edgeObj.w]) ? void 0 : ck.rank) ? xk : NaN,
        jk = Object.entries(kk).find((kk => {
          var Gk, Qk;
          return (null == (Gk = kk[1].edgeObj) ? void 0 : Gk.v) === mk.edgeObj.v && (null == (Qk = kk[1].edgeObj) ? void 0 : Qk.w) === mk.edgeObj.w && kk[1].rank === Zk
        })),
        Mk = Object.entries(kk).find((kk => {
          var mk, Qk;
          return (null == (mk = kk[1].edgeObj) ? void 0 : mk.v) === Gk.edgeObj.v && (null == (Qk = kk[1].edgeObj) ? void 0 : Qk.w) === Gk.edgeObj.w && kk[1].rank === Zk
        }));
      if (!jk || !Mk) return 0;
      let nk = null != (Hk = jk[1].order) ? Hk : NaN,
        ek = null != (Jk = Mk[1].order) ? Jk : NaN;
      return isNaN(nk - ek) ? 0 : nk - ek
    }
    var xm = "3.1.1";

    function Hm(kk) {
      kk._prev._next = kk._next, kk._next._prev = kk._prev, delete kk._next, delete kk._prev
    }

    function Jm(kk, mk) {
      if ("_next" !== kk && "_prev" !== kk) return mk
    }
    var dm = class {
        constructor() {
          hk(this, "_sentinel");
          let kk = {};
          kk._next = kk._prev = kk, this._sentinel = kk
        }
        dequeue() {
          let kk = this._sentinel,
            mk = kk._prev;
          if (mk !== kk) return Hm(mk), mk
        }
        enqueue(kk) {
          let mk = this._sentinel;
          kk._prev && kk._next && Hm(kk), kk._next = mk._next, mk._next._prev = kk, mk._next = kk, kk._prev = mk
        }
        toString() {
          let kk = [],
            mk = this._sentinel,
            Gk = mk._prev;
          for (; Gk !== mk;) kk.push(JSON.stringify(Gk, Jm)), Gk = Gk._prev;
          return "[" + kk.join(", ") + "]"
        }
      },
      Zm = () => 1;

    function jm(kk, mk) {
      if (kk.nodeCount() <= 1) return [];
      let Gk = function(kk, mk) {
        let Gk = new tk,
          Qk = 0,
          hk = 0;
        kk.nodes().forEach((kk => {
          Gk.setNode(kk, {
            v: kk,
            in: 0,
            out: 0
          })
        })), kk.edges().forEach((kk => {
          let ck = Gk.edge(kk.v, kk.w) || 0,
            xk = mk(kk),
            Hk = ck + xk;
          Gk.setEdge(kk.v, kk.w, Hk);
          let Jk = Gk.node(kk.v),
            dk = Gk.node(kk.w);
          hk = Math.max(hk, Jk.out += xk), Qk = Math.max(Qk, dk.in += xk)
        }));
        let ck = function(kk) {
            let mk = [];
            for (let Gk = 0; Gk < kk; Gk++) mk.push(Gk);
            return mk
          }(hk + Qk + 3).map((() => new dm)),
          xk = Qk + 1;
        return Gk.nodes().forEach((kk => {
          nm(ck, xk, Gk.node(kk))
        })), {
          graph: Gk,
          buckets: ck,
          zeroIdx: xk
        }
      }(kk, mk || Zm);
      return function(kk, mk, Gk) {
        var Qk;
        let hk, ck = [],
          xk = mk[mk.length - 1],
          Hk = mk[0];
        for (; kk.nodeCount();) {
          for (; hk = Hk.dequeue();) Mm(kk, mk, Gk, hk);
          for (; hk = xk.dequeue();) Mm(kk, mk, Gk, hk);
          if (kk.nodeCount())
            for (let xk = mk.length - 2; xk > 0; --xk)
              if (hk = null == (Qk = mk[xk]) ? void 0 : Qk.dequeue(), hk) {
                ck = ck.concat(Mm(kk, mk, Gk, hk, !0) || []);
                break
              }
        }
        return ck
      }(Gk.graph, Gk.buckets, Gk.zeroIdx).flatMap((mk => kk.outEdges(mk.v, mk.w) || []))
    }

    function Mm(kk, mk, Gk, Qk, hk) {
      let ck = [],
        xk = hk ? ck : void 0;
      return (kk.inEdges(Qk.v) || []).forEach((Qk => {
        let xk = kk.edge(Qk),
          Hk = kk.node(Qk.v);
        hk && ck.push({
          v: Qk.v,
          w: Qk.w
        }), Hk.out -= xk, nm(mk, Gk, Hk)
      })), (kk.outEdges(Qk.v) || []).forEach((Qk => {
        let hk = kk.edge(Qk),
          ck = Qk.w,
          xk = kk.node(ck);
        xk.in -= hk, nm(mk, Gk, xk)
      })), kk.removeNode(Qk.v), xk
    }

    function nm(kk, mk, Gk) {
      var Qk, hk, ck;
      Gk.out ? Gk.in ? null == (ck = kk[Gk.out - Gk.in + mk]) || ck.enqueue(Gk) : null == (hk = kk[kk.length - 1]) || hk.enqueue(Gk) : null == (Qk = kk[0]) || Qk.enqueue(Gk)
    }

    function em(kk, mk) {
      var Gk;
      ("greedy" === kk.graph().acyclicer ? jm(kk, (Gk = kk, kk => Gk.edge(kk).weight)) : function(kk, mk) {
        let Gk = [],
          Qk = {},
          hk = {};

        function ck(mk) {
          Object.hasOwn(hk, mk) || (hk[mk] = !0, Qk[mk] = !0, kk.outEdges(mk).forEach((kk => {
            Object.hasOwn(Qk, kk.w) ? Gk.push(kk) : ck(kk.w)
          })), delete Qk[mk])
        }

        function xk(ck) {
          var Hk;
          Object.hasOwn(hk, ck) || (hk[ck] = !0, Qk[ck] = !0, null == (Hk = kk.outEdges(ck)) || Hk.forEach((hk => {
            var Hk, Jk;
            Object.hasOwn(Qk, hk.w) || (null == (Hk = mk.node(ck)) ? void 0 : Hk.rank) > (null == (Jk = mk.node(hk.w)) ? void 0 : Jk.rank) && function(kk, mk, Gk) {
              let Qk = new Set;

              function hk(mk) {
                var ck;
                if (kk.sources().includes(mk)) return !0;
                Qk.add(mk);
                for (let xk of null != (ck = kk.inEdges(mk)) ? ck : [])
                  if ((xk.v !== Gk.v || xk.w !== Gk.w) && !Qk.has(xk.v) && hk(xk.v)) return !0;
                return !1
              }
              return hk(mk)
            }(kk, hk.w, hk) ? Gk.push(hk) : xk(hk.w)
          })), delete Qk[ck])
        }
        let Hk = ck;
        return mk && "function" == typeof mk.node && (Hk = xk), kk.sources().forEach(Hk), kk.nodes().forEach(Hk), Gk
      }(kk, null != mk ? mk : null)).forEach((mk => {
        let Gk = kk.edge(mk);
        kk.removeEdge(mk), Gk.forwardName = mk.name, Gk.reversed = !0, kk.setEdge(mk.w, mk.v, Gk, km("rev"))
      }))
    }

    function Xm(kk) {
      kk.graph().dummyChains = [], kk.edges().forEach((mk => function(kk, mk) {
        let Gk, Qk, hk, ck = mk.v,
          xk = kk.node(ck).rank,
          Hk = mk.w,
          Jk = kk.node(Hk).rank,
          dk = mk.name,
          Zk = kk.edge(mk),
          jk = Zk.labelRank;
        if (Jk === xk + 1) return;
        for (kk.removeEdge(mk), hk = 0, ++xk; xk < Jk; ++hk, ++xk) Zk.points = [], Qk = {
          width: 0,
          height: 0,
          edgeLabel: Zk,
          edgeObj: mk,
          rank: xk
        }, Gk = Bk(kk, "edge", Qk, "_d"), xk === jk && (Qk.width = Zk.width, Qk.height = Zk.height, Qk.dummy = "edge-label", Qk.labelpos = Zk.labelpos), kk.setEdge(ck, Gk, {
          weight: Zk.weight
        }, dk), 0 === hk && kk.graph().dummyChains.push(Gk), ck = Gk;
        kk.setEdge(ck, Hk, {
          weight: Zk.weight
        }, dk)
      }(kk, mk)))
    }

    function Um(kk) {
      let mk = {};
      kk.sources().forEach((function Gk(Qk) {
        let hk = kk.node(Qk);
        if (Object.hasOwn(mk, Qk)) return hk.rank;
        mk[Qk] = !0;
        let ck = kk.outEdges(Qk),
          xk = ck ? ck.map((mk => null == mk ? Number.POSITIVE_INFINITY : Gk(mk.w) - kk.edge(mk).minlen)) : [],
          Hk = yk(Math.min, xk);
        return Hk === Number.POSITIVE_INFINITY && (Hk = 0), hk.rank = Hk
      }))
    }

    function gm(kk, mk) {
      return kk.node(mk.w).rank - kk.node(mk.v).rank - kk.edge(mk).minlen
    }
    var lm = function(kk) {
      let mk = new tk({
          directed: !1
        }),
        Gk = kk.nodes();
      if (0 === Gk.length) throw new Error("Graph must have at least one node");
      let Qk, hk, ck = Gk[0],
        xk = kk.nodeCount();
      for (mk.setNode(ck, {}); pm(mk, kk) < xk && (Qk = qm(mk, kk), Qk);) hk = mk.hasNode(Qk.v) ? gm(kk, Qk) : -gm(kk, Qk), Cm(mk, kk, hk);
      return mk
    };

    function pm(kk, mk) {
      return kk.nodes().forEach((function Gk(Qk) {
        let hk = mk.nodeEdges(Qk);
        hk && hk.forEach((hk => {
          let ck = hk.v,
            xk = Qk === ck ? hk.w : ck;
          !kk.hasNode(xk) && !gm(mk, hk) && (kk.setNode(xk, {}), kk.setEdge(Qk, xk, {}), Gk(xk))
        }))
      })), kk.nodeCount()
    }

    function qm(kk, mk) {
      return mk.edges().reduce(((Gk, Qk) => {
        let hk = Number.POSITIVE_INFINITY;
        return kk.hasNode(Qk.v) !== kk.hasNode(Qk.w) && (hk = gm(mk, Qk)), hk < Gk[0] ? [hk, Qk] : Gk
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Cm(kk, mk, Gk) {
      kk.nodes().forEach((kk => mk.node(kk).rank += Gk))
    }
    var {
      preorder: om,
      postorder: Rm
    } = gk, Pm = Lm;

    function Lm(kk) {
      kk = function(kk) {
        let mk = (new tk).setGraph(kk.graph());
        return kk.nodes().forEach((Gk => mk.setNode(Gk, kk.node(Gk)))), kk.edges().forEach((Gk => {
          let Qk = mk.edge(Gk.v, Gk.w) || {
              weight: 0,
              minlen: 1
            },
            hk = kk.edge(Gk);
          mk.setEdge(Gk.v, Gk.w, {
            weight: Qk.weight + hk.weight,
            minlen: Math.max(Qk.minlen, hk.minlen)
          })
        })), mk
      }(kk), Um(kk);
      let mk, Gk, Qk = lm(kk);
      for (Tm(Qk), im(Qk, kk); mk = um(Qk);) Gk = Dm(Qk, kk, mk), am(Qk, kk, mk, Gk)
    }

    function im(kk, mk) {
      let Gk = Rm(kk, kk.nodes());
      Gk = Gk.slice(0, Gk.length - 1), Gk.forEach((Gk => function(kk, mk, Gk) {
        let Qk = kk.node(Gk).parent,
          hk = kk.edge(Gk, Qk);
        hk.cutvalue = Im(kk, mk, Gk)
      }(kk, mk, Gk)))
    }

    function Im(kk, mk, Gk) {
      let Qk = kk.node(Gk).parent,
        hk = !0,
        ck = mk.edge(Gk, Qk),
        xk = 0;
      ck || (hk = !1, ck = mk.edge(Qk, Gk)), xk = ck.weight;
      let Hk = mk.nodeEdges(Gk);
      return Hk && Hk.forEach((ck => {
        let Hk = ck.v === Gk,
          Jk = Hk ? ck.w : ck.v;
        if (Jk !== Qk) {
          let Qk = Hk === hk,
            dk = mk.edge(ck).weight;
          if (xk += Qk ? dk : -dk, function(kk, mk, Gk) {
              return kk.hasEdge(mk, Gk)
            }(kk, Gk, Jk)) {
            let mk = kk.edge(Gk, Jk).cutvalue;
            xk += Qk ? -mk : mk
          }
        }
      })), xk
    }

    function Tm(kk, mk) {
      arguments.length < 2 && (mk = kk.nodes()[0]), Sm(kk, {}, 1, mk)
    }

    function Sm(kk, mk, Gk, Qk, hk) {
      let ck = Gk,
        xk = kk.node(Qk);
      mk[Qk] = !0;
      let Hk = kk.neighbors(Qk);
      return Hk && Hk.forEach((hk => {
        Object.hasOwn(mk, hk) || (Gk = Sm(kk, mk, Gk, hk, Qk))
      })), xk.low = ck, xk.lim = Gk++, hk ? xk.parent = hk : delete xk.parent, Gk
    }

    function um(kk) {
      return kk.edges().find((mk => kk.edge(mk).cutvalue < 0))
    }

    function Dm(kk, mk, Gk) {
      let Qk = Gk.v,
        hk = Gk.w;
      mk.hasEdge(Qk, hk) || (Qk = Gk.w, hk = Gk.v);
      let ck = kk.node(Qk),
        xk = kk.node(hk),
        Hk = ck,
        Jk = !1;
      return ck.lim > xk.lim && (Hk = xk, Jk = !0), mk.edges().filter((mk => Jk === wm(kk, kk.node(mk.v), Hk) && Jk !== wm(kk, kk.node(mk.w), Hk))).reduce(((kk, Gk) => gm(mk, Gk) < gm(mk, kk) ? Gk : kk))
    }

    function am(kk, mk, Gk, Qk) {
      let hk = Gk.v,
        ck = Gk.w;
      kk.removeEdge(hk, ck), kk.setEdge(Qk.v, Qk.w, {}), Tm(kk), im(kk, mk),
        function(kk, mk) {
          let Gk = kk.nodes().find((mk => !kk.node(mk).parent));
          if (!Gk) return;
          let Qk = om(kk, [Gk]);
          Qk = Qk.slice(1), Qk.forEach((Gk => {
            let Qk = kk.node(Gk).parent,
              hk = mk.edge(Gk, Qk),
              ck = !1;
            hk || (hk = mk.edge(Qk, Gk), ck = !0), mk.node(Gk).rank = mk.node(Qk).rank + (ck ? hk.minlen : -hk.minlen)
          }))
        }(kk, mk)
    }

    function wm(kk, mk, Gk) {
      return Gk.low <= mk.lim && mk.lim <= Gk.lim
    }
    Lm.initLowLimValues = Tm, Lm.initCutValues = im, Lm.calcCutValue = Im, Lm.leaveEdge = um, Lm.enterEdge = Dm, Lm.exchangeEdges = am;
    var Em = function(kk) {
      let mk = kk.graph().ranker;
      if ("function" == typeof mk) return mk(kk);
      switch (mk) {
        case "network-simplex":
        default:
          Om(kk);
          break;
        case "tight-tree":
          ! function(kk) {
            Um(kk), lm(kk)
          }(kk);
          break;
        case "longest-path":
          Ym(kk);
        case "none":
      }
    };
    var Ym = Um;

    function Om(kk) {
      Pm(kk)
    }
    var Km = function(kk) {
      let mk = function(kk) {
          let mk = {},
            Gk = 0;

          function Qk(hk) {
            let ck = Gk;
            kk.children(hk).forEach(Qk), mk[hk] = {
              low: ck,
              lim: Gk++
            }
          }
          return kk.children(hm).forEach(Qk), mk
        }(kk),
        Gk = kk.graph();
      if (!Array.isArray(Gk.dummyChains)) return;
      Gk.dummyChains.forEach((Gk => {
        let Qk = kk.node(Gk),
          hk = Qk.edgeObj,
          ck = function(kk, mk, Gk, Qk) {
            let hk, ck = [],
              xk = [],
              Hk = Math.min(mk[Gk].low, mk[Qk].low),
              Jk = Math.max(mk[Gk].lim, mk[Qk].lim);
            hk = Gk;
            do {
              hk = kk.parent(hk), ck.push(hk)
            } while (hk && (mk[hk].low > Hk || Jk > mk[hk].lim));
            let dk = hk,
              Zk = Qk;
            for (;
              (Zk = kk.parent(Zk)) !== dk;) xk.push(Zk);
            return {
              path: ck.concat(xk.reverse()),
              lca: dk
            }
          }(kk, mk, hk.v, hk.w),
          xk = ck.path,
          Hk = ck.lca,
          Jk = 0,
          dk = xk[Jk],
          Zk = !0;
        for (; Gk !== hk.w;) {
          if (Qk = kk.node(Gk), Zk) {
            for (;
              (dk = xk[Jk]) !== Hk && kk.node(dk).maxRank < Qk.rank;) Jk++;
            dk === Hk && (Zk = !1)
          }
          if (!Zk) {
            for (; Jk < xk.length - 1 && kk.node(xk[Jk + 1]).minRank <= Qk.rank;) Jk++;
            dk = xk[Jk]
          }
          void 0 !== dk && kk.setParent(Gk, dk), Gk = kk.successors(Gk)[0]
        }
      }))
    };

    function bm(kk) {
      let mk = Bk(kk, "root", {}, "_root"),
        Gk = function(kk) {
          let mk = {};

          function Gk(Qk, hk) {
            let ck = kk.children(Qk);
            ck && ck.length && ck.forEach((kk => Gk(kk, hk + 1))), mk[Qk] = hk
          }
          return kk.children(hm).forEach((kk => Gk(kk, 1))), mk
        }(kk),
        Qk = Object.values(Gk),
        hk = yk(Math.max, Qk) - 1,
        ck = 2 * hk + 1;
      kk.graph().nestingRoot = mk, kk.edges().forEach((mk => kk.edge(mk).minlen *= ck));
      let xk = function(kk) {
        return kk.edges().reduce(((mk, Gk) => mk + kk.edge(Gk).weight), 0)
      }(kk) + 1;
      kk.children(hm).forEach((Qk => {
        tm(kk, mk, ck, xk, hk, Gk, Qk)
      })), kk.graph().nodeRankFactor = ck
    }

    function tm(kk, mk, Gk, Qk, hk, ck, xk) {
      var Hk;
      let Jk = kk.children(xk);
      if (!Jk.length) return void(xk !== mk && kk.setEdge(mk, xk, {
        weight: 0,
        minlen: Gk
      }));
      let dk = zk(kk, "_bt"),
        Zk = zk(kk, "_bb"),
        jk = kk.node(xk);
      kk.setParent(dk, xk), jk.borderTop = dk, kk.setParent(Zk, xk), jk.borderBottom = Zk, Jk.forEach((Hk => {
        var Jk;
        tm(kk, mk, Gk, Qk, hk, ck, Hk);
        let jk = kk.node(Hk),
          Mk = jk.borderTop ? jk.borderTop : Hk,
          nk = jk.borderBottom ? jk.borderBottom : Hk,
          ek = jk.borderTop ? Qk : 2 * Qk,
          Xk = Mk !== nk ? 1 : hk - (null != (Jk = ck[xk]) ? Jk : 0) + 1;
        kk.setEdge(dk, Mk, {
          weight: ek,
          minlen: Xk,
          nestingEdge: !0
        }), kk.setEdge(nk, Zk, {
          weight: ek,
          minlen: Xk,
          nestingEdge: !0
        })
      })), kk.parent(xk) || kk.setEdge(mk, dk, {
        weight: 0,
        minlen: hk + (null != (Hk = ck[xk]) ? Hk : 0)
      })
    }
    var Bm = function(kk) {
      kk.children(hm).forEach((function mk(Gk) {
        let Qk = kk.children(Gk),
          hk = kk.node(Gk);
        if (Qk.length && Qk.forEach(mk), hk && Object.hasOwn(hk, "minRank")) {
          hk.borderLeft = [], hk.borderRight = [];
          for (let mk = hk.minRank, Qk = hk.maxRank + 1; mk < Qk; ++mk) Nm(kk, "borderLeft", "_bl", Gk, hk, mk), Nm(kk, "borderRight", "_br", Gk, hk, mk)
        }
      }))
    };

    function Nm(kk, mk, Gk, Qk, hk, ck) {
      let xk = {
          width: 0,
          height: 0,
          rank: ck,
          borderType: mk
        },
        Hk = hk[mk][ck - 1],
        Jk = Bk(kk, "border", xk, Gk);
      hk[mk][ck] = Jk, kk.setParent(Jk, Qk), Hk && kk.setEdge(Hk, Jk, {
        weight: 1
      })
    }

    function Wm(kk) {
      var mk;
      let Gk = null == (mk = kk.graph().rankdir) ? void 0 : mk.toLowerCase();
      ("bt" === Gk || "rl" === Gk) && function(kk) {
        kk.nodes().forEach((mk => Am(kk.node(mk)))), kk.edges().forEach((mk => {
          var Gk;
          let Qk = kk.edge(mk);
          null == (Gk = Qk.points) || Gk.forEach(Am), Object.hasOwn(Qk, "y") && Am(Qk)
        }))
      }(kk), ("lr" === Gk || "rl" === Gk) && (function(kk) {
        kk.nodes().forEach((mk => ym(kk.node(mk)))), kk.edges().forEach((mk => {
          var Gk;
          let Qk = kk.edge(mk);
          null == (Gk = Qk.points) || Gk.forEach(ym), Object.hasOwn(Qk, "x") && ym(Qk)
        }))
      }(kk), Vm(kk))
    }

    function Vm(kk) {
      kk.nodes().forEach((mk => zm(kk.node(mk)))), kk.edges().forEach((mk => zm(kk.edge(mk))))
    }

    function zm(kk) {
      let mk = kk.width;
      kk.width = kk.height, kk.height = mk
    }

    function Am(kk) {
      kk.y = -kk.y
    }

    function ym(kk) {
      let mk = kk.x;
      kk.x = kk.y, kk.y = mk
    }

    function Fm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gk = {},
        Qk = kk.nodes().filter((mk => !kk.children(mk).length)),
        hk = Qk.map((mk => kk.node(mk).rank)),
        ck = mm(yk(Math.max, hk) + 1).map((() => []));
      return Qk.sort(((mk, Gk) => kk.node(mk).rank - kk.node(Gk).rank)).forEach((function Qk(hk) {
        if (Gk[hk]) return;
        Gk[hk] = !0;
        let xk = kk.node(hk);
        ck[xk.rank].push(hk);
        let Hk = kk.successors(hk);
        Hk && [...Hk].sort(((Gk, Qk) => function(Gk, Qk) {
          let hk = kk.node(Gk),
            ck = kk.node(Qk);
          return cm(mk, hk, ck)
        }(Gk, Qk))).forEach(Qk)
      })), ck
    }

    function fm(kk, mk) {
      let Gk = 0;
      for (let Qk = 1; Qk < mk.length; ++Qk) Gk += rm(kk, mk[Qk - 1], mk[Qk]);
      return Gk
    }

    function rm(kk, mk, Gk) {
      let Qk = function(kk, mk) {
          return kk.reduce(((kk, Gk, Qk) => (kk[Gk] = mk[Qk], kk)), {})
        }(Gk, Gk.map(((kk, mk) => mk))),
        hk = mk.flatMap((mk => {
          let Gk = kk.outEdges(mk);
          return Gk ? Gk.map((mk => ({
            pos: Qk[mk.w],
            weight: kk.edge(mk).weight
          }))).sort(((kk, mk) => kk.pos - mk.pos)) : []
        })),
        ck = 1;
      for (; ck < Gk.length;) ck <<= 1;
      let xk = 2 * ck - 1;
      ck -= 1;
      let Hk = new Array(xk).fill(0),
        Jk = 0;
      return hk.forEach((kk => {
        let mk = kk.pos + ck;
        Hk[mk] += kk.weight;
        let Gk = 0;
        for (; mk > 0;) mk % 2 && (Gk += Hk[mk + 1]), mk = mk - 1 >> 1, Hk[mk] += kk.weight;
        Jk += kk.weight * Gk
      })), Jk
    }

    function sm(kk, mk) {
      let Gk = {};
      return kk.forEach(((kk, mk) => {
          let Qk = {
            indegree: 0,
            in: [],
            out: [],
            vs: [kk.v],
            i: mk
          };
          void 0 !== kk.barycenter && (Qk.barycenter = kk.barycenter, Qk.weight = kk.weight), Gk[kk.v] = Qk
        })), mk.edges().forEach((kk => {
          let mk = Gk[kk.v],
            Qk = Gk[kk.w];
          void 0 !== mk && void 0 !== Qk && (Qk.indegree++, mk.out.push(Qk))
        })),
        function(kk) {
          let mk = [];

          function Gk(kk) {
            return mk => {
              mk.merged || (void 0 === mk.barycenter || void 0 === kk.barycenter || mk.barycenter >= kk.barycenter) && function(kk, mk) {
                let Gk = 0,
                  Qk = 0;
                kk.weight && (Gk += kk.barycenter * kk.weight, Qk += kk.weight), mk.weight && (Gk += mk.barycenter * mk.weight, Qk += mk.weight), kk.vs = mk.vs.concat(kk.vs), kk.barycenter = Gk / Qk, kk.weight = Qk, kk.i = Math.min(mk.i, kk.i), mk.merged = !0
              }(kk, mk)
            }
          }

          function Qk(mk) {
            return Gk => {
              Gk.in.push(mk), 0 === --Gk.indegree && kk.push(Gk)
            }
          }
          for (; kk.length;) {
            let hk = kk.pop();
            mk.push(hk), hk.in.reverse().forEach(Gk(hk)), hk.out.forEach(Qk(hk))
          }
          return mk.filter((kk => !kk.merged)).map((kk => Gm(kk, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Gk).filter((kk => !kk.indegree)))
    }

    function kG(kk, mk, Gk, Qk, hk) {
      let ck = {},
        xk = null,
        Hk = null,
        Jk = hk;
      "boolean" == typeof mk ? (Jk = mk, ck = {}) : mk && (ck = mk, xk = null != Gk ? Gk : null, Hk = null != Qk ? Qk : null);
      let dk = function(kk, mk) {
          let Gk = {
            lhs: [],
            rhs: []
          };
          return kk.forEach((kk => {
            mk(kk) ? Gk.lhs.push(kk) : Gk.rhs.push(kk)
          })), Gk
        }(kk, (kk => Object.hasOwn(kk, "barycenter"))),
        Zk = dk.lhs,
        jk = dk.rhs.sort(((kk, mk) => mk.i - kk.i)),
        Mk = [],
        nk = 0,
        ek = 0,
        Xk = 0;
      Zk.sort(function(kk, mk, Gk) {
        return (Qk, hk) => {
          if (Qk.barycenter < hk.barycenter) return -1;
          if (Qk.barycenter > hk.barycenter) return 1;
          if (kk && ("string" == typeof Qk.vs[0] || "string" == typeof hk.vs[0])) {
            let Gk = kk.node(Qk.vs[0]),
              ck = kk.node(hk.vs[0]),
              xk = cm(mk, Gk, ck);
            if (0 !== xk) return xk
          }
          return Gk ? hk.i - Qk.i : Qk.i - hk.i
        }
      }(Hk, xk, !!Jk));
      for (let [gk, lk] of Object.entries(ck)) {
        let kk = Zk.findIndex((kk => kk.vs[0] === gk));
        Zk.splice(kk + 1, 0, lk)
      }
      Xk = mG(Mk, jk, Xk), Zk.forEach((kk => {
        Xk += kk.vs.length, Mk.push(kk.vs), nk += kk.barycenter * kk.weight, ek += kk.weight, Xk = mG(Mk, jk, Xk)
      }));
      let Uk = {
        vs: Mk.flat(1)
      };
      return ek && (Uk.barycenter = nk / ek, Uk.weight = ek), Uk
    }

    function mG(kk, mk, Gk) {
      let Qk;
      for (; mk.length && (Qk = mk[mk.length - 1]).i <= Gk;) mk.pop(), kk.push(Qk.vs), Gk++;
      return Gk
    }

    function GG(kk, mk, Gk, Qk, hk) {
      var ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk;
      let Uk = null,
        gk = hk;
      "boolean" == typeof Qk ? (gk = Qk, Uk = null) : void 0 !== Qk && (Uk = Qk);
      let lk = kk.children(mk),
        pk = kk.node(mk),
        qk = pk ? pk.borderLeft : void 0,
        Ck = pk ? pk.borderRight : void 0,
        Rk = {};
      qk && (lk = lk.filter((kk => kk !== qk && kk !== Ck)));
      let Pk = function(kk) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((mk => {
          let Gk = kk.inEdges(mk);
          if (!Gk || !Gk.length) return {
            v: mk
          };
          {
            let Qk = Gk.reduce(((mk, Gk) => {
              let Qk = kk.edge(Gk),
                hk = kk.node(Gk.v);
              return {
                sum: mk.sum + Qk.weight * hk.order,
                weight: mk.weight + Qk.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: mk,
              barycenter: Qk.sum / Qk.weight,
              weight: Qk.weight
            }
          }
        }))
      }(kk, lk);
      Pk.forEach((mk => {
        if (kk.children(mk.v).length) {
          let {
            result: Qk
          } = GG(kk, mk.v, Gk, Uk, gk);
          Rk[mk.v] = Qk, Object.hasOwn(Qk, "barycenter") && function(kk, mk) {
            void 0 !== kk.barycenter ? (kk.barycenter = (kk.barycenter * kk.weight + mk.barycenter * mk.weight) / (kk.weight + mk.weight), kk.weight += mk.weight) : (kk.barycenter = mk.barycenter, kk.weight = mk.weight)
          }(mk, Qk)
        }
      }));
      let Lk = sm(Pk, Gk);
      ! function(kk, mk) {
        kk.forEach((kk => {
          kk.vs = kk.vs.flatMap((kk => mk[kk] ? mk[kk].vs : kk))
        }))
      }(Lk, Rk);
      let ik = {},
        Ik = !1;
      for (let vk = 0; vk < Lk.length; vk++)
        for (let mk = vk + 1; mk < Lk.length; mk++)
          if (Lk[vk] && Lk[mk] && null != (ck = Lk[vk]) && ck.barycenter && null != (xk = Lk[mk]) && xk.barycenter && (null == (Hk = Lk[vk]) ? void 0 : Hk.barycenter) === Lk[mk].barycenter) {
            let Gk = null != (dk = null == (Jk = Lk[vk]) ? void 0 : Jk.vs[0]) ? dk : "",
              Qk = null != (jk = null == (Zk = Lk[mk]) ? void 0 : Zk.vs[0]) ? jk : "",
              hk = kk.node(Gk),
              ck = kk.node(Qk);
            if ("edge" === hk.dummy && "edge" === ck.dummy && (null == (Mk = hk.edgeObj) ? void 0 : Mk.v) === (null == (nk = ck.edgeObj) ? void 0 : nk.v) && (null == (ek = hk.edgeObj) ? void 0 : ek.w) === (null == (Xk = ck.edgeObj) ? void 0 : Xk.w)) {
              if (hk.edgeLabel.reversed) {
                ik[Qk] = Lk[vk], Lk.splice(vk, 1), vk--;
                break
              }
              ik[Gk] = Lk[mk], Lk.splice(mk, 1), mk--
            } else Ik = !0
          } let Tk = kG(Lk, ik, Uk, kk, gk);
      if (qk && Ck) {
        Tk.vs = [qk, Tk.vs, Ck].flat(1);
        let mk = kk.predecessors(qk);
        if (mk && mk.length) {
          let Gk = kk.node(mk[0]),
            Qk = kk.predecessors(Ck),
            hk = kk.node(Qk[0]);
          Object.hasOwn(Tk, "barycenter") || (Tk.barycenter = 0, Tk.weight = 0), Tk.barycenter = (Tk.barycenter * Tk.weight + Gk.order + hk.order) / (Tk.weight + 2), Tk.weight += 2
        }
      }
      return Object.defineProperty(Tk, "result", {
        value: Tk,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Tk, "usedBias", {
        value: Ik,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Tk
    }

    function QG(kk, mk, Gk, Qk) {
      Qk || (Qk = kk.nodes());
      let hk = function(kk) {
          let mk;
          for (; kk.hasNode(mk = km("_root")););
          return mk
        }(kk),
        ck = new tk({
          compound: !0
        }).setGraph({
          root: hk
        }).setDefaultNodeLabel((mk => kk.node(mk)));
      return Qk.forEach((Qk => {
        let xk = kk.node(Qk),
          Hk = kk.parent(Qk);
        if (xk.rank === mk || xk.minRank <= mk && mk <= xk.maxRank) {
          ck.setNode(Qk), ck.setParent(Qk, Hk || hk);
          let Jk = kk[Gk](Qk);
          Jk && Jk.forEach((mk => {
            let Gk = mk.v === Qk ? mk.w : mk.v,
              hk = ck.edge(Gk, Qk),
              xk = void 0 !== hk ? hk.weight : 0;
            ck.setEdge(Gk, Qk, {
              weight: kk.edge(mk).weight + xk
            })
          })), Object.hasOwn(xk, "minRank") && ck.setNode(Qk, {
            borderLeft: xk.borderLeft[mk],
            borderRight: xk.borderRight[mk]
          })
        }
      })), ck
    }

    function hG(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof mk.customOrder) return void mk.customOrder(kk, hG);
      let Qk = Fk(kk),
        hk = cG(kk, mm(1, Qk + 1), "inEdges"),
        ck = cG(kk, mm(Qk - 1, -1, -1), "outEdges"),
        xk = Fm(kk, Gk);
      if (HG(kk, xk), mk.disableOptimalOrderHeuristic) return;
      let Hk, Jk = Number.POSITIVE_INFINITY,
        dk = mk.constraints || [];
      for (let Zk = 0, jk = 0; jk < 4; ++Zk, ++jk) {
        xG(Zk % 2 ? hk : ck, Zk % 4 >= 2, dk, Gk), xk = Vk(kk);
        let mk = fm(kk, xk);
        mk < Jk ? (jk = 0, Hk = Object.assign({}, xk), Jk = mk) : mk === Jk && (Hk = structuredClone(xk))
      }
      HG(kk, Hk)
    }

    function cG(kk, mk, Gk) {
      let Qk = new Map,
        hk = (kk, mk) => {
          Qk.has(kk) || Qk.set(kk, []), Qk.get(kk).push(mk)
        };
      for (let ck of kk.nodes()) {
        let mk = kk.node(ck);
        if ("number" == typeof mk.rank && hk(mk.rank, ck), "number" == typeof mk.minRank && "number" == typeof mk.maxRank)
          for (let kk = mk.minRank; kk <= mk.maxRank; kk++) kk !== mk.rank && hk(kk, ck)
      }
      return mk.map((function(mk) {
        return QG(kk, mk, Gk, Qk.get(mk) || [])
      }))
    }

    function xG(kk, mk, Gk, Qk) {
      let hk = !0,
        ck = new tk;
      kk.forEach((function(kk) {
        Gk.forEach((kk => ck.setEdge(kk.left, kk.right)));
        let xk = kk.graph().root,
          {
            result: Hk,
            usedBias: Jk
          } = GG(kk, xk, ck, Qk, hk);
        mk && Jk && (hk = !hk), Hk.vs.forEach(((mk, Gk) => kk.node(mk).order = Gk)),
          function(kk, mk, Gk) {
            let Qk, hk = {};
            Gk.forEach((Gk => {
              let ck, xk, Hk = kk.parent(Gk);
              for (; Hk;) {
                if (ck = kk.parent(Hk), ck ? (xk = hk[ck], hk[ck] = Hk) : (xk = Qk, Qk = Hk), xk && xk !== Hk) return void mk.setEdge(xk, Hk);
                Hk = ck
              }
            }))
          }(kk, ck, Hk.vs)
      }))
    }

    function HG(kk, mk) {
      Object.values(mk).forEach((mk => mk.forEach(((mk, Gk) => kk.node(mk).order = Gk))))
    }

    function JG(kk, mk, Gk) {
      if (mk > Gk) {
        let kk = mk;
        mk = Gk, Gk = kk
      }
      let Qk = kk[mk];
      Qk || (kk[mk] = Qk = {}), Qk[Gk] = !0
    }

    function dG(kk, mk, Gk) {
      if (mk > Gk) {
        let kk = mk;
        mk = Gk, Gk = kk
      }
      let Qk = kk[mk];
      return void 0 !== Qk && Object.hasOwn(Qk, Gk)
    }

    function ZG(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ck = {},
        xk = function(kk, mk, Gk, Qk) {
          let hk = new tk,
            ck = kk.graph(),
            xk = function(kk, mk, Gk) {
              return (Qk, hk, ck) => {
                let xk, Hk = Qk.node(hk),
                  Jk = Qk.node(ck),
                  dk = 0;
                if (dk += Hk.width / 2, Object.hasOwn(Hk, "labelpos")) switch (Hk.labelpos.toLowerCase()) {
                  case "l":
                    xk = -Hk.width / 2;
                    break;
                  case "r":
                    xk = Hk.width / 2
                }
                if (xk && (dk += Gk ? xk : -xk), xk = void 0, dk += (Hk.dummy ? mk : kk) / 2, dk += (Jk.dummy ? mk : kk) / 2, dk += Jk.width / 2, Object.hasOwn(Jk, "labelpos")) switch (Jk.labelpos.toLowerCase()) {
                  case "l":
                    xk = Jk.width / 2;
                    break;
                  case "r":
                    xk = -Jk.width / 2
                }
                return xk && (dk += Gk ? xk : -xk), dk
              }
            }(ck.nodesep, ck.edgesep, Qk);
          return mk.forEach((mk => {
            let Qk;
            mk.forEach((mk => {
              let ck = Gk[mk];
              if (void 0 !== ck) {
                if (hk.setNode(ck), void 0 !== Qk) {
                  let Hk = Gk[Qk];
                  if (void 0 !== Hk) {
                    let Gk = hk.edge(Hk, ck);
                    hk.setEdge(Hk, ck, Math.max(xk(kk, mk, Qk), Gk || 0))
                  }
                }
                Qk = mk
              }
            }))
          })), hk
        }(kk, mk, Gk, hk),
        Hk = hk ? "borderLeft" : "borderRight";

      function Jk(kk, mk) {
        let Gk = xk.nodes().slice(),
          Qk = {},
          hk = Gk.pop();
        for (; hk;) {
          if (Qk[hk]) kk(hk);
          else {
            Qk[hk] = !0, Gk.push(hk);
            for (let kk of mk(hk)) Gk.push(kk)
          }
          hk = Gk.pop()
        }
      }
      return Jk((function(kk) {
        let mk = xk.inEdges(kk);
        ck[kk] = mk ? mk.reduce(((kk, mk) => {
          var Gk;
          let Qk = null != (Gk = ck[mk.v]) ? Gk : 0,
            hk = xk.edge(mk);
          return Math.max(kk, Qk + (void 0 !== hk ? hk : 0))
        }), 0) : 0
      }), (function(kk) {
        return xk.predecessors(kk) || []
      })), Jk((function(mk) {
        let Gk = xk.outEdges(mk),
          Qk = Number.POSITIVE_INFINITY;
        Gk && (Qk = Gk.reduce(((kk, mk) => {
          let Gk = ck[mk.w],
            Qk = xk.edge(mk);
          return Math.min(kk, (void 0 !== Gk ? Gk : 0) - (void 0 !== Qk ? Qk : 0))
        }), Number.POSITIVE_INFINITY));
        let hk = kk.node(mk);
        Qk !== Number.POSITIVE_INFINITY && hk.borderType !== Hk && (ck[mk] = Math.max(void 0 !== ck[mk] ? ck[mk] : 0, Qk))
      }), (function(kk) {
        return xk.successors(kk) || []
      })), Object.keys(Qk).forEach((kk => {
        var mk;
        let Qk = Gk[kk];
        void 0 !== Qk && (ck[kk] = null != (mk = ck[Qk]) ? mk : 0)
      })), ck
    }

    function jG(kk, mk) {
      let Gk, Qk = Vk(kk),
        hk = Object.assign(function(kk, mk) {
          let Gk = {};
          return mk.length && mk.reduce((function(mk, Qk) {
            let hk = 0,
              ck = 0,
              xk = mk.length,
              Hk = Qk[Qk.length - 1];
            return Qk.forEach(((mk, Jk) => {
              let dk = function(kk, mk) {
                  if (kk.node(mk).dummy) {
                    let Gk = kk.predecessors(mk);
                    if (Gk) return Gk.find((mk => kk.node(mk).dummy))
                  }
                }(kk, mk),
                Zk = dk ? kk.node(dk).order : xk;
              (dk || mk === Hk) && (Qk.slice(ck, Jk + 1).forEach((mk => {
                let Qk = kk.predecessors(mk);
                Qk && Qk.forEach((Qk => {
                  let ck = kk.node(Qk),
                    xk = ck.order;
                  (xk < hk || Zk < xk) && (!ck.dummy || !kk.node(mk).dummy) && JG(Gk, Qk, mk)
                }))
              })), ck = Jk + 1, hk = Zk)
            })), Qk
          })), Gk
        }(kk, Qk), function(kk, mk) {
          let Gk = {};

          function Qk(mk, Qk, hk, ck, xk) {
            mm(Qk, hk).forEach((Qk => {
              let hk = mk[Qk];
              if (void 0 !== hk && kk.node(hk).dummy) {
                let mk = kk.predecessors(hk);
                mk && mk.forEach((mk => {
                  if (void 0 === mk) return;
                  let Qk = kk.node(mk);
                  Qk.dummy && (Qk.order < ck || Qk.order > xk) && JG(Gk, mk, hk)
                }))
              }
            }))
          }
          return mk.length && mk.reduce((function(mk, Gk) {
            let hk = -1,
              ck = -1,
              xk = 0;
            return Gk.forEach(((Hk, Jk) => {
              if ("border" === kk.node(Hk).dummy) {
                let mk = kk.predecessors(Hk);
                if (mk && mk.length) {
                  let Hk = mk[0];
                  if (void 0 === Hk) return;
                  ck = kk.node(Hk).order, Qk(Gk, xk, Jk, hk, ck), xk = Jk, hk = ck
                }
              }
              Qk(Gk, xk, Gk.length, ck, mk.length)
            })), Gk
          })), Gk
        }(kk, Qk)),
        ck = {};
      ["u", "d"].forEach((xk => {
        Gk = "u" === xk ? Qk : Object.values(Qk).reverse(), ["l", "r"].forEach((Qk => {
          "r" === Qk && (Gk = Gk.map((kk => Object.values(kk).reverse())));
          let Hk = function(kk, mk, Gk, Qk, hk) {
              let ck = {},
                xk = {},
                Hk = {};
              return mk.forEach((kk => {
                kk.forEach(((kk, mk) => {
                  ck[kk] = kk, xk[kk] = kk, Hk[kk] = mk
                }))
              })), mk.forEach((mk => {
                let Jk = -1,
                  dk = -1,
                  Zk = !1,
                  jk = mk,
                  Mk = mk.findIndex((mk => (null == hk ? void 0 : hk.includes(mk)) || MG(mk, kk, hk)));
                Mk > 0 && (jk = [mk[Mk], ...mk.slice(0, Mk), ...mk.slice(Mk + 1)], Zk = !0), jk.forEach((mk => {
                  var jk;
                  let Mk = Qk(mk);
                  if (Mk && Mk.length) {
                    null != hk && hk.includes(mk) && (Mk = Mk.filter((mk => MG(mk, kk, hk))));
                    let Qk = Mk.sort(((kk, mk) => {
                        let Gk = Hk[kk],
                          Qk = Hk[mk];
                        return (void 0 !== Gk ? Gk : 0) - (void 0 !== Qk ? Qk : 0)
                      })),
                      nk = (Qk.length - 1) / 2;
                    for (let kk = Math.floor(nk), hk = Math.ceil(nk); kk <= hk; ++kk) {
                      let hk = Qk[kk];
                      if (void 0 === hk) continue;
                      let Mk = Hk[hk];
                      if (void 0 !== Mk && xk[mk] === mk && Jk < Mk && Hk[hk] !== dk && !dG(Gk, mk, hk)) {
                        let kk = ck[hk];
                        void 0 !== kk && (xk[hk] = mk, xk[mk] = ck[mk] = kk, Jk = Mk, Zk && (Jk = -1, dk = null != (jk = Hk[hk]) ? jk : -1, Zk = !1))
                      }
                    }
                  }
                }))
              })), {
                root: ck,
                align: xk
              }
            }(kk, Gk, hk, (mk => ("u" === xk ? kk.predecessors(mk) : kk.successors(mk)) || []), mk),
            Jk = ZG(kk, Gk, Hk.root, Hk.align, "r" === Qk);
          "r" === Qk && (Jk = Qm(Jk, (kk => -kk))), ck[xk + Qk] = Jk
        }))
      }));
      let xk = function(kk, mk) {
        return Object.values(mk).reduce(((mk, Gk) => {
          let Qk = Number.NEGATIVE_INFINITY,
            hk = Number.POSITIVE_INFINITY;
          Object.entries(Gk).forEach((mk => {
            let [Gk, ck] = mk, xk = function(kk, mk) {
              return kk.node(mk).width
            }(kk, Gk) / 2;
            Qk = Math.max(ck + xk, Qk), hk = Math.min(ck - xk, hk)
          }));
          let ck = Qk - hk;
          return ck < mk[0] && (mk = [ck, Gk]), mk
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(kk, ck);
      return function(kk, mk) {
          let Gk = Object.values(mk),
            Qk = yk(Math.min, Gk),
            hk = yk(Math.max, Gk);
          ["u", "d"].forEach((Gk => {
            ["l", "r"].forEach((ck => {
              let xk = Gk + ck,
                Hk = kk[xk];
              if (!Hk || Hk === mk) return;
              let Jk = Object.values(Hk),
                dk = Qk - yk(Math.min, Jk);
              "l" !== ck && (dk = hk - yk(Math.max, Jk)), dk && (kk[xk] = Qm(Hk, (kk => kk + dk)))
            }))
          }))
        }(ck, xk),
        function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Gk = kk.ul;
          return Gk ? Qm(Gk, ((Gk, Qk) => {
            var hk, ck;
            if (mk) {
              let Gk = mk.toLowerCase(),
                hk = kk[Gk];
              if (hk && void 0 !== hk[Qk]) return hk[Qk]
            }
            let xk = Object.values(kk).map((kk => {
              let mk = kk[Qk];
              return void 0 !== mk ? mk : 0
            })).sort(((kk, mk) => kk - mk));
            return ((null != (hk = xk[1]) ? hk : 0) + (null != (ck = xk[2]) ? ck : 0)) / 2
          })) : {}
        }(ck, kk.graph().align)
    }

    function MG(kk, mk, Gk) {
      var Qk;
      if (!Gk) return !1;
      let hk = null == (Qk = mk.node(kk)) ? void 0 : Qk.edgeObj;
      if (!hk || mk.node(kk).edgeLabel.reversed) return !1;
      let ck = Gk.indexOf(null == hk ? void 0 : hk.v),
        xk = Gk.indexOf(null == hk ? void 0 : hk.w);
      return -1 !== ck && -1 !== xk && ck === (xk + 1) % Gk.length || ck === (xk - 1) % Gk.length
    }

    function nG(kk, mk) {
      (function(kk) {
        let mk = Vk(kk),
          Gk = kk.graph(),
          Qk = Gk.ranksep,
          hk = Gk.rankalign,
          ck = 0;
        mk.forEach((mk => {
          let Gk = mk.reduce(((mk, Gk) => {
            var Qk;
            let hk = null != (Qk = kk.node(Gk).height) ? Qk : 0;
            return mk > hk ? mk : hk
          }), 0);
          mk.forEach((mk => {
            let Qk = kk.node(mk);
            Qk.y = "top" === hk ? ck + Qk.height / 2 : "bottom" === hk ? ck + Gk - Qk.height / 2 : ck + Gk / 2
          })), ck += Gk + Qk
        }))
      })(kk = Nk(kk)), Object.entries(jG(kk, mk)).forEach((mk => {
        let [Gk, Qk] = mk;
        return kk.node(Gk).x = Qk
      }))
    }
    var eG = new WeakMap;

    function XG(kk) {
      return gG(kk, rk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), kk
    }

    function UG(kk, mk, Gk) {
      let Qk = mk;
      for (; void 0 !== Qk;) {
        let mk = kk.parent(Qk);
        if (mk === Gk) return Qk;
        Qk = mk
      }
    }

    function gG(kk, mk, Gk) {
      var Qk;
      let hk = kk.nodes().filter((mk => kk.children(mk).length)),
        ck = {};
      hk.forEach((Qk => {
        let hk = kk.node(Qk);
        if (hk && hk.rankdir) {
          let xk = new tk({
            multigraph: !0,
            compound: !0
          });
          xk.setGraph({
            rankdir: hk.rankdir
          });
          let Hk = kk.children(Qk);
          Hk.forEach((mk => {
            let Gk = {
              ...kk.node(mk)
            };
            xk.setNode(mk, Gk);
            let hk = kk.parent(mk);
            hk && hk !== Qk && Hk.includes(hk) && xk.setParent(mk, hk)
          }));
          let Jk = new Set;
          kk.edges().forEach((mk => {
            let Gk = UG(kk, mk.v, Qk),
              hk = UG(kk, mk.w, Qk);
            if (Gk && hk && Gk !== hk) {
              let Qk = `${Gk}\0${hk}`;
              Jk.has(Qk) || (Jk.add(Qk), xk.setEdge(Gk, hk, {
                ...kk.edge(mk)
              }))
            }
          })), gG(xk, mk, Gk);
          let dk = TG(xk);
          lG(dk, mk, Gk, null), pG(xk, dk);
          let Zk = 1 / 0,
            jk = 1 / 0,
            Mk = -1 / 0,
            nk = -1 / 0;
          xk.nodes().forEach((kk => {
            if (kk === Qk) return;
            let mk = xk.node(kk);
            mk && "number" == typeof mk.x && "number" == typeof mk.y && "number" == typeof mk.width && "number" == typeof mk.height && (Zk = Math.min(Zk, mk.x - mk.width / 2), Mk = Math.max(Mk, mk.x + mk.width / 2), jk = Math.min(jk, mk.y - mk.height / 2), nk = Math.max(nk, mk.y + mk.height / 2))
          })), (!isFinite(Zk) || !isFinite(jk) || !isFinite(Mk) || !isFinite(nk)) && (Zk = jk = 0, Mk = nk = 0);
          let ek = Mk - Zk,
            Xk = nk - jk;
          ck[Qk] = {
            minX: Zk,
            PG: jk,
            maxX: Mk,
            LG: nk,
            width: ek,
            height: Xk,
            offsetX: Zk,
            offsetY: jk
          }, hk._dagreClusterSubgraph = xk
        }
      }));
      let xk = [],
        Hk = new Map;
      hk.forEach((mk => {
        let Gk = kk.node(mk);
        Gk && Gk.rankdir && ck[mk] && Hk.set(mk, (kk.children(mk) || []).filter((kk => kk !== mk)))
      }));
      let Jk = new Set([...Hk.values()].flat()),
        dk = new Map;
      Hk.forEach(((mk, Gk) => {
        Jk.has(Gk) || dk.set(Gk, (mk => {
          let Gk = [],
            Qk = (kk.children(mk) || []).filter((kk => kk !== mk));
          for (; Qk.length > 0;) {
            let mk = Qk.shift();
            Gk.push(mk), (kk.children(mk) || []).filter((kk => kk !== mk)).forEach((kk => Qk.push(kk)))
          }
          return Gk
        })(Gk))
      }));
      let Zk = new Set([...dk.values()].flat()),
        jk = kk => {
          for (let [mk, Gk] of dk)
            if (Gk.includes(kk)) return mk;
          return kk
        },
        Mk = [];
      kk.edges().forEach((mk => {
        (Zk.has(mk.v) || Zk.has(mk.w)) && Mk.push({
          edge: mk,
          label: kk.edge(mk)
        })
      }));
      let nk = new Map;
      Zk.forEach((mk => {
        let Gk = kk.parent(mk);
        nk.set(mk, "string" == typeof Gk ? Gk : void 0)
      })), dk.forEach(((mk, Gk) => {
        let Qk = kk.node(Gk),
          hk = [];
        mk.forEach((mk => {
          let Gk = kk.node(mk);
          Gk && (hk.push({
            id: mk,
            node: Gk,
            parent: nk.get(mk)
          }), kk.removeNode(mk))
        }));
        let Hk = Mk.filter((kk => {
            let {
              edge: Gk
            } = kk;
            return mk.includes(Gk.v) || mk.includes(Gk.w)
          })),
          Jk = ck[Gk];
        Qk && (xk.push({
          clusterId: Gk,
          subgraph: Qk._dagreClusterSubgraph,
          bounds: Jk,
          children: mk,
          removedNodes: hk,
          removedEdges: Hk
        }), Qk.width = Jk.width, Qk.height = Jk.height)
      }));
      let ek = new Set;
      Mk.forEach((mk => {
        let {
          edge: Gk,
          label: Qk
        } = mk, hk = jk(Gk.v), ck = jk(Gk.w);
        if (hk !== ck && kk.hasNode(hk) && kk.hasNode(ck)) {
          let mk = `${hk}\0${ck}`;
          ek.has(mk) || (ek.add(mk), kk.setEdge(hk, ck, {
            ...Qk,
            width: 0,
            height: 0
          }))
        }
      }));
      let Xk = TG(kk),
        Uk = lG(Xk, mk, Gk, null != (Qk = eG.get(kk)) ? Qk : null);
      eG.set(kk, Uk), pG(kk, Xk), ek.forEach((mk => {
        let Gk = mk.indexOf("\0"),
          Qk = mk.slice(0, Gk),
          hk = mk.slice(Gk + 1);
        kk.hasEdge(Qk, hk) && kk.removeEdge(Qk, hk)
      })), xk.forEach((mk => {
        let {
          clusterId: Gk,
          subgraph: Qk,
          bounds: hk,
          removedNodes: ck,
          removedEdges: xk
        } = mk;
        var Hk, Jk;
        let dk = kk.node(Gk),
          Zk = null != (Hk = null == dk ? void 0 : dk.x) ? Hk : 0,
          jk = null != (Jk = null == dk ? void 0 : dk.y) ? Jk : 0,
          Mk = (hk.minX + hk.maxX) / 2,
          nk = (hk.PG + hk.LG) / 2;
        ck.forEach((mk => {
          let {
            id: Gk,
            node: Qk,
            parent: hk
          } = mk;
          kk.setNode(Gk, Qk), void 0 !== hk && kk.setParent(Gk, hk)
        })), xk.forEach((mk => {
          let {
            edge: Gk,
            label: Qk
          } = mk;
          kk.setEdge(Gk, Qk)
        })), Qk.nodes().forEach((mk => {
          if (mk === Gk) return;
          let hk = Qk.node(mk),
            ck = kk.node(mk);
          ck && hk && "number" == typeof hk.x && "number" == typeof hk.y && (ck.x = Zk + (hk.x - Mk), ck.y = jk + (hk.y - nk))
        })), delete dk._dagreClusterSubgraph
      })), hk.forEach((mk => {
        var Gk, Qk;
        let hk = kk.node(mk),
          xk = ck[mk];
        if (hk && hk.rankdir && hk._dagreClusterSubgraph && xk) {
          let ck = hk._dagreClusterSubgraph,
            Hk = null != (Gk = hk.x) ? Gk : 0,
            Jk = null != (Qk = hk.y) ? Qk : 0,
            dk = (xk.minX + xk.maxX) / 2,
            Zk = (xk.PG + xk.LG) / 2;
          ck.nodes().forEach((Gk => {
            if (Gk === mk) return;
            let Qk = ck.node(Gk),
              hk = kk.node(Gk);
            if (hk && Qk && "number" == typeof Qk.x && "number" == typeof Qk.y) {
              let kk = Qk.x - dk,
                mk = Qk.y - Zk;
              hk.x = Hk + kk, hk.y = Jk + mk
            }
          })), delete hk._dagreClusterSubgraph
        }
      }))
    }

    function lG(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var hk, ck;
      let xk = !1 !== (null == Gk ? void 0 : Gk.useDynamic),
        Hk = xk && null != (hk = null == Qk ? void 0 : Qk.graph) ? hk : null,
        Jk = xk && null != (ck = null == Qk ? void 0 : Qk.rawNodes) ? ck : null;
      mk("    makeSpaceForEdgeLabels", (() => function(kk) {
        let mk = kk.graph();
        mk.ranksep /= 2, kk.edges().forEach((Gk => {
          var Qk;
          let hk = kk.edge(Gk);
          hk.minlen *= 2, "c" !== (null != (Qk = hk.labelpos) ? Qk : "r").toLowerCase() && ("TB" === mk.rankdir || "BT" === mk.rankdir ? hk.width += hk.labeloffset : hk.height += hk.labeloffset)
        }))
      }(kk))), mk("    removeSelfEdges", (() => function(kk) {
        kk.edges().forEach((mk => {
          if (mk.v === mk.w) {
            let Gk = kk.node(mk.v);
            Gk.selfEdges || (Gk.selfEdges = []), Gk.selfEdges.push({
              e: mk,
              label: kk.edge(mk)
            }), kk.removeEdge(mk)
          }
        }))
      }(kk))), mk("    acyclic", (() => em(kk, Hk))), mk("    nestingGraph.run", (() => bm(kk))), mk("    rank", (() => Em(Nk(kk)))), mk("    injectEdgeLabelProxies", (() => function(kk) {
        kk.edges().forEach((mk => {
          let Gk = kk.edge(mk);
          if (Gk.width && Gk.height) {
            let Gk = kk.node(mk.v),
              Qk = {
                rank: (kk.node(mk.w).rank - Gk.rank) / 2 + Gk.rank,
                e: mk
              };
            Bk(kk, "edge-proxy", Qk, "_ep")
          }
        }))
      }(kk))), mk("    removeEmptyRanks", (() => function(kk) {
        let mk = kk.nodes().map((mk => kk.node(mk).rank)).filter((kk => void 0 !== kk)),
          Gk = yk(Math.min, mk),
          Qk = [];
        kk.nodes().forEach((mk => {
          let hk = kk.node(mk).rank - Gk;
          Qk[hk] || (Qk[hk] = []), Qk[hk].push(mk)
        }));
        let hk = 0,
          ck = kk.graph().nodeRankFactor;
        Array.from(Qk).forEach(((mk, Gk) => {
          void 0 === mk && Gk % ck !== 0 ? --hk : void 0 !== mk && hk && mk.forEach((mk => kk.node(mk).rank += hk))
        }))
      }(kk))), mk("    nestingGraph.cleanup", (() => function(kk) {
        let mk = kk.graph();
        kk.removeNode(mk.nestingRoot), delete mk.nestingRoot, kk.edges().forEach((mk => {
          kk.edge(mk).nestingEdge && kk.removeEdge(mk)
        }))
      }(kk))), mk("    normalizeRanks", (() => function(kk) {
        let mk = kk.nodes().map((mk => {
            let Gk = kk.node(mk).rank;
            return void 0 === Gk ? Number.MAX_VALUE : Gk
          })),
          Gk = yk(Math.min, mk);
        kk.nodes().forEach((mk => {
          let Qk = kk.node(mk);
          Object.hasOwn(Qk, "rank") && (Qk.rank -= Gk)
        }))
      }(kk))), mk("    assignRankMinMax", (() => function(kk) {
        let mk = 0;
        kk.nodes().forEach((Gk => {
          let Qk = kk.node(Gk);
          Qk.borderTop && (Qk.minRank = kk.node(Qk.borderTop).rank, Qk.maxRank = kk.node(Qk.borderBottom).rank, mk = Math.max(mk, Qk.maxRank))
        })), kk.graph().maxRank = mk
      }(kk))), mk("    removeEdgeLabelProxies", (() => function(kk) {
        kk.nodes().forEach((mk => {
          let Gk = kk.node(mk);
          if ("edge-proxy" === Gk.dummy) {
            let Qk = Gk;
            kk.edge(Qk.e).labelRank = Gk.rank, kk.removeNode(mk)
          }
        }))
      }(kk))), mk("    normalize.run", (() => Xm(kk))), mk("    parentDummyChains", (() => Km(kk))), mk("    addBorderSegments", (() => Bm(kk))), mk("    order", (() => hG(kk, Gk, Jk))), mk("    insertSelfEdges", (() => function(kk) {
        Vk(kk).forEach((mk => {
          let Gk = 0;
          mk.forEach(((mk, Qk) => {
            let hk = kk.node(mk);
            "number" != typeof hk.rank && (hk.rank = 0), hk.order = Qk + Gk, (hk.selfEdges || []).forEach((mk => {
              Bk(kk, "selfedge", {
                width: mk.label.width,
                height: mk.label.height,
                rank: hk.rank,
                order: Qk + ++Gk,
                e: mk.e,
                edgeLabel: mk.label
              }, "_se"), (!Array.isArray(mk.label.points) || 7 !== mk.label.points.length) && (mk.label.points = [{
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
            })), delete hk.selfEdges
          }))
        }))
      }(kk))), mk("    adjustCoordinateSystem", (() => function(kk) {
        var mk;
        let Gk = null == (mk = kk.graph().rankdir) ? void 0 : mk.toLowerCase();
        ("lr" === Gk || "rl" === Gk) && Vm(kk)
      }(kk))), mk("    position", (() => nG(kk, Gk.corePath))), mk("    positionSelfEdges", (() => function(kk) {
        kk.nodes().forEach((mk => {
          let Gk = kk.node(mk),
            Qk = kk => "number" == typeof kk && isFinite(kk);
          if ("selfedge" === Gk.dummy) {
            let hk = Gk,
              ck = kk.node(hk.e.v),
              xk = Qk(null == ck ? void 0 : ck.x) ? ck.x : 0,
              Hk = Qk(null == ck ? void 0 : ck.y) ? ck.y : 0,
              Jk = Qk(null == ck ? void 0 : ck.width) ? ck.width : 0,
              dk = Qk(null == ck ? void 0 : ck.height) ? ck.height : 0,
              Zk = Qk(Gk.x) ? Gk.x : xk,
              jk = Qk(Gk.y) ? Gk.y : Hk,
              Mk = Jk / 2,
              nk = dk / 2;
            hk.edgeLabel.points = [{
              x: Zk + Mk,
              y: jk - nk
            }, {
              x: Zk + Mk,
              y: jk - nk
            }, {
              x: Zk,
              y: jk
            }, {
              x: Zk - Mk,
              y: jk + nk
            }, {
              x: Zk - Mk,
              y: jk + nk
            }, {
              x: Zk,
              y: jk
            }, {
              x: Zk,
              y: jk
            }], hk.edgeLabel.x = Zk, hk.edgeLabel.y = jk, kk.setEdge(hk.e, hk.edgeLabel), kk.removeNode(mk)
          } else Gk && Array.isArray(Gk.selfEdges) && Gk.selfEdges.forEach((kk => {
            if (!Array.isArray(kk.label.points) || 7 !== kk.label.points.length) {
              let mk = Qk(Gk.x) ? Gk.x : 0,
                hk = Qk(Gk.y) ? Gk.y : 0,
                ck = (Qk(Gk.width) ? Gk.width : 0) / 2,
                xk = (Qk(Gk.height) ? Gk.height : 0) / 2;
              kk.label.points = [{
                x: mk + ck,
                y: hk - xk
              }, {
                x: mk + ck,
                y: hk - xk
              }, {
                x: mk,
                y: hk
              }, {
                x: mk - ck,
                y: hk + xk
              }, {
                x: mk - ck,
                y: hk + xk
              }, {
                x: mk,
                y: hk
              }, {
                x: mk,
                y: hk
              }]
            }
          }))
        }))
      }(kk)));
      let dk = JSON.parse(JSON.stringify(kk._nodes));
      return mk("    removeBorderNodes", (() => function(kk) {
        kk.nodes().forEach((mk => {
          if (kk.children(mk).length) {
            let Gk = kk.node(mk),
              Qk = kk.node(Gk.borderTop),
              hk = kk.node(Gk.borderBottom),
              ck = kk.node(Gk.borderLeft[Gk.borderLeft.length - 1]),
              xk = kk.node(Gk.borderRight[Gk.borderRight.length - 1]);
            Gk.width = Math.abs(xk.x - ck.x), Gk.height = Math.abs(hk.y - Qk.y), Gk.x = ck.x + Gk.width / 2, Gk.y = Qk.y + Gk.height / 2
          }
        })), kk.nodes().forEach((mk => {
          "border" === kk.node(mk).dummy && kk.removeNode(mk)
        }))
      }(kk))), mk("    normalize.undo", (() => function(kk) {
        kk.graph().dummyChains.forEach((mk => {
          let Gk, Qk = kk.node(mk),
            hk = Qk.edgeLabel;
          for (kk.setEdge(Qk.edgeObj, hk); Qk.dummy;) Gk = kk.successors(mk)[0], kk.removeNode(mk), hk.points.push({
            x: Qk.x,
            y: Qk.y
          }), "edge-label" === Qk.dummy && (hk.x = Qk.x, hk.y = Qk.y, hk.width = Qk.width, hk.height = Qk.height), mk = Gk, Qk = kk.node(mk)
        }))
      }(kk))), mk("    fixupEdgeLabelCoords", (() => function(kk) {
        kk.edges().forEach((mk => {
          let Gk = kk.edge(mk);
          if (Object.hasOwn(Gk, "x")) switch (("l" === Gk.labelpos || "r" === Gk.labelpos) && (Gk.width -= Gk.labeloffset), Gk.labelpos) {
            case "l":
              Gk.x -= Gk.width / 2 + Gk.labeloffset;
              break;
            case "r":
              Gk.x += Gk.width / 2 + Gk.labeloffset
          }
        }))
      }(kk))), mk("    undoCoordinateSystem", (() => Wm(kk))), mk("    translateGraph", (() => function(kk) {
        let mk = Number.POSITIVE_INFINITY,
          Gk = 0,
          Qk = Number.POSITIVE_INFINITY,
          hk = 0,
          ck = kk.graph(),
          xk = ck.marginx || 0,
          Hk = ck.marginy || 0;

        function Jk(kk) {
          let ck = kk.x,
            xk = kk.y,
            Hk = kk.width,
            Jk = kk.height;
          mk = Math.min(mk, ck - Hk / 2), Gk = Math.max(Gk, ck + Hk / 2), Qk = Math.min(Qk, xk - Jk / 2), hk = Math.max(hk, xk + Jk / 2)
        }
        kk.nodes().forEach((mk => Jk(kk.node(mk)))), kk.edges().forEach((mk => {
          let Gk = kk.edge(mk);
          Object.hasOwn(Gk, "x") && Jk(Gk)
        })), mk -= xk, Qk -= Hk, kk.nodes().forEach((Gk => {
          let hk = kk.node(Gk);
          hk.x -= mk, hk.y -= Qk
        })), kk.edges().forEach((Gk => {
          let hk = kk.edge(Gk);
          hk.points.forEach((kk => {
            kk.x -= mk, kk.y -= Qk
          })), Object.hasOwn(hk, "x") && (hk.x -= mk), Object.hasOwn(hk, "y") && (hk.y -= Qk)
        })), ck.width = Gk - mk + xk, ck.height = hk - Qk + Hk
      }(kk))), mk("    assignNodeIntersects", (() => function(kk) {
        kk.edges().forEach((mk => {
          if (mk.v === mk.w) return;
          let Gk, Qk, hk = kk.edge(mk),
            ck = kk.node(mk.v),
            xk = kk.node(mk.w);
          hk.points ? (Gk = hk.points[0], Qk = hk.points[hk.points.length - 1]) : (hk.points = [], Gk = xk, Qk = ck), hk.points.unshift(Wk(ck, Gk)), hk.points.push(Wk(xk, Qk))
        }))
      }(kk))), mk("    reversePoints", (() => function(kk) {
        kk.edges().forEach((mk => {
          let Gk = kk.edge(mk);
          Gk.reversed && Gk.points.reverse()
        }))
      }(kk))), mk("    acyclic.undo", (() => function(kk) {
        kk.edges().forEach((mk => {
          let Gk = kk.edge(mk);
          if (Gk.reversed) {
            kk.removeEdge(mk);
            let Qk = Gk.forwardName;
            delete Gk.reversed, delete Gk.forwardName, kk.setEdge(mk.w, mk.v, Gk, Qk)
          }
        }))
      }(kk))), {
        graph: kk,
        rawNodes: dk
      }
    }

    function pG(kk, mk) {
      kk.nodes().forEach((Gk => {
        let Qk = kk.node(Gk),
          hk = mk.node(Gk);
        Qk && (Qk.x = hk.x, Qk.y = hk.y, Qk.order = hk.order, Qk.rank = hk.rank, mk.children(Gk).length && (Qk.width = hk.width, Qk.height = hk.height))
      })), kk.edges().forEach((Gk => {
        let Qk = kk.edge(Gk),
          hk = mk.edge(Gk);
        Qk.points = hk.points, Object.hasOwn(hk, "x") && (Qk.x = hk.x, Qk.y = hk.y)
      })), kk.graph().width = mk.graph().width, kk.graph().height = mk.graph().height
    }
    var qG = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      CG = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      oG = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      RG = ["width", "height", "rank"],
      PG = {
        width: 0,
        height: 0
      },
      LG = ["minlen", "weight", "width", "height", "labeloffset"],
      iG = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      IG = ["labelpos"];

    function TG(kk) {
      let mk = new tk({
          multigraph: !0,
          compound: !0
        }),
        Gk = SG(kk.graph());
      return mk.setGraph(Object.assign({}, CG, vG(Gk, qG), Gm(Gk, oG))), kk.nodes().forEach((Gk => {
        let Qk = vG(SG(kk.node(Gk)), RG);
        Object.keys(PG).forEach((kk => {
          void 0 === Qk[kk] && (Qk[kk] = PG[kk])
        })), mk.setNode(Gk, Qk);
        let hk = kk.parent(Gk);
        void 0 !== hk && mk.setParent(Gk, hk)
      })), kk.edges().forEach((Gk => {
        let Qk = SG(kk.edge(Gk));
        mk.setEdge(Gk, Object.assign({}, iG, vG(Qk, LG), Gm(Qk, IG)))
      })), mk
    }

    function vG(kk, mk) {
      return Qm(Gm(kk, mk), Number)
    }

    function SG(kk) {
      let mk = {};
      return kk && Object.entries(kk).forEach((kk => {
        let [Gk, Qk] = kk;
        "string" == typeof Gk && (Gk = Gk.toLowerCase()), mk[Gk] = Qk
      })), mk
    }

    function uG(kk) {
      let mk = Vk(kk),
        Gk = new tk({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return kk.nodes().forEach((mk => {
        Gk.setNode(mk, {
          label: mk
        }), Gk.setParent(mk, "layer" + kk.node(mk).rank)
      })), kk.edges().forEach((kk => Gk.setEdge(kk.v, kk.w, {}, kk.name))), mk.forEach(((kk, mk) => {
        let Qk = "layer" + mk;
        Gk.setNode(Qk, {
          rank: "same"
        }), kk.reduce(((kk, mk) => (Gk.setEdge(kk, mk, {
          style: "invis"
        }), mk)))
      })), Gk
    }
    var DG = {
        time: fk,
        notime: rk
      },
      aG = {
        graphlib: ck,
        version: xm,
        layout: XG,
        debug: uG,
        util: {
          time: fk,
          notime: rk
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);