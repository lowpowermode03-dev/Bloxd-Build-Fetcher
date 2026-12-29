export const id = 347;
export const ids = [347];
export const modules = {
  44382: (hh, bh, Bh) => {
    Bh.d(bh, {
      Ad: () => Fh,
      Bb: () => Vh,
      Cc: () => rb,
      Cg: () => wB,
      D: () => Ih,
      Dc: () => xb,
      De: () => eB,
      Df: () => vx,
      Ed: () => gh,
      Eg: () => rB,
      F: () => dh,
      Fb: () => Xh,
      Fe: () => TB,
      Fg: () => KB,
      Hc: () => ob,
      Hf: () => Bx,
      Hg: () => yB,
      I: () => jb,
      Ib: () => Kb,
      Id: () => Hb,
      Ie: () => UB,
      J: () => Th,
      Je: () => PB,
      Jg: () => WB,
      Ke: () => aB,
      L: () => eh,
      Lc: () => Lh,
      Ld: () => Zh,
      Lf: () => Vx,
      Mb: () => Ah,
      Md: () => nh,
      Me: () => gB,
      Mg: () => HB,
      Nb: () => hB,
      Nd: () => fb,
      O: () => Rx,
      Of: () => bx,
      Pc: () => Rb,
      Pe: () => NB,
      Qe: () => EB,
      Rb: () => Jh,
      Rd: () => yb,
      S: () => ub,
      Sb: () => Eh,
      Se: () => SB,
      Sf: () => xx,
      T: () => Uh,
      Tc: () => Zb,
      Te: () => zB,
      U: () => Mb,
      Ud: () => ch,
      Ue: () => JB,
      V: () => Eb,
      Vb: () => Mh,
      Vc: () => Bb,
      Vd: () => Wb,
      Vf: () => kx,
      Wd: () => Ub,
      We: () => jB,
      Yb: () => bb,
      Z: () => rh,
      Zb: () => tb,
      Zc: () => Qh,
      Ze: () => DB,
      Zf: () => AB,
      _: () => Ab,
      _d: () => cb,
      ac: () => Ph,
      ad: () => wh,
      be: () => hb,
      bf: () => cB,
      bg: () => CB,
      c: () => kh,
      cb: () => qh,
      cf: () => Zx,
      db: () => xB,
      dc: () => Sh,
      dd: () => xh,
      de: () => uh,
      ed: () => Yh,
      eg: () => fB,
      f: () => Oh,
      g: () => ih,
      gd: () => Ob,
      gf: () => YB,
      gg: () => MB,
      hb: () => VB,
      hc: () => kb,
      hd: () => fh,
      he: () => jh,
      ig: () => sB,
      je: () => lh,
      jf: () => dB,
      k: () => sh,
      kc: () => Kh,
      kd: () => th,
      l: () => RB,
      lb: () => zh,
      ld: () => Hh,
      le: () => oh,
      mc: () => mh,
      mg: () => qB,
      n: () => vB,
      ne: () => ZB,
      nf: () => QB,
      o: () => vh,
      ob: () => BB,
      od: () => kB,
      pf: () => IB,
      pg: () => mB,
      qb: () => bB,
      qc: () => nb,
      qg: () => GB,
      r: () => Db,
      rd: () => OB,
      re: () => Ox,
      s: () => eb,
      sc: () => Rh,
      t: () => Gh,
      tc: () => Gb,
      td: () => Ch,
      tf: () => pB,
      ub: () => Tb,
      uc: () => Dh,
      ud: () => Nh,
      ug: () => tB,
      v: () => Pb,
      ve: () => uB,
      w: () => Wh,
      wf: () => LB,
      xb: () => vb,
      xe: () => XB,
      y: () => Vb,
      yc: () => yh,
      yd: () => ah,
      yg: () => FB,
      z: () => ph,
      ze: () => lB,
      zf: () => hx,
      zg: () => iB
    });
    const xh = -2147483648,
      Vh = 12,
      kh = 12,
      Oh = 4095,
      vh = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      Zh = {
        Alive: 1,
        Crouching: 2,
        OnGround: 4,
        InFluid: 8,
        Spectating: 16,
        AttemptingBreak: 32,
        Aiming: 64,
        FirstPerson: 128,
        Replay: 256,
        Breaking: 512,
        CursorAim: 1024,
        FreeCam: 2048,
        ZoomFirstPerson: 4096,
        JumpHeld: 8192,
        Flying: 16384,
        CanFly: 32768,
        PadSneakToggled: 65536,
        DropAhead: 131072,
        FreeCamMoves: 262144
      },
      Rh = {
        None: 0,
        Entity: 1,
        Open: 2,
        Close: 3,
        Milk: 4,
        Shear: 5,
        Tame: 6,
        TameWith: 7,
        Feed: 8,
        Ride: 9
      },
      nh = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      oh = {
        Alive: 16
      },
      Wh = 32,
      Th = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      Hh = {
        opacity: 0,
        zIndex: 1,
        overlayColour: 2,
        canAttack: 3,
        canSee: 4,
        interactable: 5,
        interactionPrompt: 6,
        showDamageAmounts: 7,
        lockHeadToBody: 8,
        killfeedColour: 9,
        meshScaling: 10,
        colorInLobbyLeaderboard: 11,
        lobbyLeaderboardValues: 12,
        lobbyLeaderboardTags: 13,
        nameTagInfo: 14,
        hasPriorityNametag: 15,
        alwaysInInterest: 16,
        multilineTextBox: 17,
        ranks: 18,
        nameColour: 19,
        hideNameSeed: 20,
        _leaderboardAround: 21,
        _invincible: 22,
        _isAlive: 23,
        _invisibleEffect: 24,
        _glowingEffect: 25,
        _armourReductionSum: 26,
        _protectionEnchantSum: 27,
        _receivingDamageMultiplier: 28
      },
      th = 4294967295,
      fh = 0,
      Xh = 4294967295,
      Kh = 4,
      mh = 123,
      wh = -2147483648,
      lh = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      Ch = 51,
      ih = 5,
      Yh = 4294967295,
      Qh = 4294967295,
      Lh = 128,
      ph = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      dh = 16,
      Ih = 255,
      Jh = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      Sh = {
        AltVeto: 1,
        AltAction: 2,
        Click: 3,
        ChangeBlock: 4,
        DropItem: 5,
        Tick: 6,
        Message: 7,
        Create: 8,
        Director: 11
      },
      ah = {
        Hotbar: 256,
        Drop: 257
      },
      Nh = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      gh = {
        Rate: 0,
        Gyro: 1
      },
      Fh = {
        Active: 1,
        JumpHeld: 2,
        JumpPressed: 4,
        Running: 8,
        SprintHeld: 16,
        SneakHeld: 32,
        SneakHoldMode: 64,
        Peek: 128,
        EndToggle: 256
      },
      sh = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      qh = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      zh = {
        LookPointed: 1,
        Held: 2
      },
      ch = 3,
      Dh = {
        Synced: 0,
        ChestOpened: 1,
        ChestClosed: 2,
        ChestRefreshed: 3,
        EnchantingTable: 4,
        HotbarRequest: 5,
        Scrolled: 6,
        NumberKey: 7,
        DropRequested: 8
      },
      jh = {
        ToggleMenu: 0,
        EditBoard: 1,
        EditCodeBlock: 2,
        ViewCodeBlock: 3,
        EditCustomLobbyBlock: 4,
        OpenIronChest: 5,
        EditNameTag: 6,
        EditBook: 7,
        CantChangeBlock: 8,
        MiddleBarStart: 9,
        MiddleBarStop: 10,
        AimingOverlay: 11,
        BottomMessage: 12,
        Hitmarker: 13,
        ShotsLeft: 14,
        Crosshair: 15,
        ChargeStage: 16,
        EmoteWheelClose: 17,
        BlockMined: 18
      },
      eh = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      Gh = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      yh = {
        Stackable: 1
      },
      Ph = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      rh = {
        Detail: 1,
        RoomForOne: 2
      },
      Uh = {
        HaveIngredients: 1,
        Listed: 2
      },
      Ah = {
        HasOpts: 1
      },
      Mh = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      Eh = {
        Up: 1,
        Down: 2
      },
      uh = {
        TwoD: 1,
        Loop: 2
      },
      hb = {
        StopAfter: 1
      },
      bb = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      Bb = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      xb = 255,
      Vb = 65535,
      kb = 255,
      Ob = 65535,
      vb = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      Zb = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      Rb = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      nb = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      ob = 4294967295,
      Wb = 4294967295,
      Tb = 255,
      Hb = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        Local: 2,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      tb = {
        critical: 123
      },
      fb = 4294967295,
      Xb = {
        BYTES: 4,
        pW: (hh, bh) => hh.getUint32(bh + 0, !0)
      },
      Kb = {
        BYTES: 12,
        serverId: (hh, bh) => hh.getInt32(bh + 0, !0),
        index: (hh, bh) => hh.getUint32(bh + 4, !0),
        kind: (hh, bh) => hh.getUint16(bh + 8, !0)
      },
      mb = {
        BYTES: 20,
        pos: (hh, bh, Bh) => hh.getInt32(bh + 0 + 4 * Bh, !0),
        actual: (hh, bh) => hh.getUint32(bh + 12, !0),
        dataLen: (hh, bh) => hh.getUint32(bh + 16, !0)
      },
      wb = {
        BYTES: 20,
        what: (hh, bh) => hh.getUint8(bh + 0),
        value: (hh, bh) => hh.getInt16(bh + 2, !0),
        pos: (hh, bh, Bh) => hh.getInt32(bh + 4 + 4 * Bh, !0),
        block: (hh, bh) => hh.getUint32(bh + 16, !0)
      },
      lb = {
        BYTES: 4,
        item: (hh, bh) => hh.getUint16(bh + 0, !0),
        slot: (hh, bh) => hh.getUint8(bh + 2)
      },
      Cb = {
        BYTES: 16,
        target: (hh, bh) => hh.getInt32(bh + 0, !0),
        damage: (hh, bh) => hh.getFloat32(bh + 4, !0),
        distance: (hh, bh) => hh.getFloat32(bh + 8, !0),
        crit: (hh, bh) => hh.getUint8(bh + 12)
      },
      ib = {
        BYTES: 4,
        slot: (hh, bh) => hh.getUint16(bh + 0, !0)
      },
      Yb = {
        BYTES: 20,
        what: (hh, bh) => hh.getUint8(bh + 0),
        value: (hh, bh) => hh.getInt16(bh + 2, !0),
        pos: (hh, bh, Bh) => hh.getInt32(bh + 4 + 4 * Bh, !0),
        block: (hh, bh) => hh.getUint32(bh + 16, !0)
      },
      Qb = {
        BYTES: 12,
        serverId: (hh, bh) => hh.getInt32(bh + 0, !0),
        index: (hh, bh) => hh.getUint32(bh + 4, !0),
        what: (hh, bh) => hh.getUint16(bh + 8, !0)
      },
      Lb = {
        BYTES: 24,
        cx: (hh, bh) => hh.getInt32(bh + 0, !0),
        cy: (hh, bh) => hh.getInt32(bh + 4, !0),
        cz: (hh, bh) => hh.getInt32(bh + 8, !0),
        slot: (hh, bh) => hh.getUint32(bh + 12, !0),
        generation: (hh, bh) => hh.getUint32(bh + 16, !0),
        flags: (hh, bh) => hh.getUint32(bh + 20, !0)
      },
      pb = {
        BYTES: 44,
        pos: (hh, bh, Bh) => hh.getFloat64(bh + 0 + 8 * Bh, !0),
        sound: (hh, bh) => hh.getUint16(bh + 24, !0),
        flags: (hh, bh) => hh.getUint16(bh + 26, !0),
        handle: (hh, bh) => hh.getUint32(bh + 28, !0),
        volume: (hh, bh) => hh.getFloat32(bh + 32, !0),
        rate: (hh, bh) => hh.getFloat32(bh + 36, !0),
        refDist: (hh, bh) => hh.getFloat32(bh + 40, !0)
      },
      db = {
        BYTES: 28,
        pos: (hh, bh, Bh) => hh.getFloat64(bh + 0 + 8 * Bh, !0),
        handle: (hh, bh) => hh.getUint32(bh + 24, !0)
      },
      Ib = {
        BYTES: 16,
        handle: (hh, bh) => hh.getUint32(bh + 0, !0),
        volume: (hh, bh) => hh.getFloat32(bh + 4, !0),
        rate: (hh, bh) => hh.getFloat32(bh + 8, !0),
        refDist: (hh, bh) => hh.getFloat32(bh + 12, !0)
      },
      Jb = {
        BYTES: 12,
        handle: (hh, bh) => hh.getUint32(bh + 0, !0),
        to: (hh, bh) => hh.getFloat32(bh + 4, !0),
        ms: (hh, bh) => hh.getUint16(bh + 8, !0),
        flags: (hh, bh) => hh.getUint16(bh + 10, !0)
      },
      Sb = {
        BYTES: 4,
        handle: (hh, bh) => hh.getUint32(bh + 0, !0)
      },
      ab = {
        BYTES: 8,
        reason: (hh, bh) => hh.getUint8(bh + 0),
        code: (hh, bh) => hh.getUint8(bh + 1),
        version: (hh, bh) => hh.getUint32(bh + 4, !0)
      },
      Nb = {
        BYTES: 4,
        key: (hh, bh) => hh.getUint8(bh + 0),
        tag: (hh, bh) => hh.getUint8(bh + 1)
      },
      gb = {
        BYTES: 16,
        save: (hh, bh) => hh.getUint32(bh + 0, !0),
        index: (hh, bh) => hh.getUint32(bh + 4, !0),
        ptr: (hh, bh) => hh.getUint32(bh + 8, !0),
        len: (hh, bh) => hh.getUint32(bh + 12, !0)
      },
      Fb = {
        BYTES: 16,
        save: (hh, bh) => hh.getUint32(bh + 0, !0),
        kind: (hh, bh) => hh.getUint8(bh + 4),
        parts: (hh, bh) => hh.getUint32(bh + 8, !0),
        bytes: (hh, bh) => hh.getUint32(bh + 12, !0)
      },
      sb = {
        BYTES: 4,
        totalTicks: (hh, bh) => hh.getUint32(bh + 0, !0)
      },
      qb = {
        BYTES: 24,
        what: (hh, bh) => hh.getUint8(bh + 0),
        int: (hh, bh) => hh.getInt32(bh + 4, !0),
        x: (hh, bh) => hh.getFloat64(bh + 8, !0),
        y: (hh, bh) => hh.getFloat64(bh + 16, !0)
      },
      zb = {
        BYTES: 8,
        what: (hh, bh) => hh.getUint8(bh + 0),
        kind: (hh, bh) => hh.getUint8(bh + 1),
        save: (hh, bh) => hh.getUint32(bh + 4, !0)
      },
      cb = {
        BYTES: 4,
        kv: (hh, bh) => hh.getUint16(bh + 0, !0)
      },
      Db = {
        BYTES: 360,
        eye: (hh, bh, Bh) => hh.getFloat64(bh + 0 + 8 * Bh, !0),
        localPos: (hh, bh, Bh) => hh.getFloat64(bh + 24 + 8 * Bh, !0),
        Lbh: (hh, bh, Bh) => hh.getFloat64(bh + 48 + 8 * Bh, !0),
        viewProj: (hh, bh, Bh) => hh.getFloat32(bh + 72 + 4 * Bh, !0),
        origin: (hh, bh, Bh) => hh.getInt32(bh + 136 + 4 * Bh, !0),
        heading: (hh, bh) => hh.getFloat32(bh + 148, !0),
        pitch: (hh, bh) => hh.getFloat32(bh + 152, !0),
        tanHalfFovX: (hh, bh) => hh.getFloat32(bh + 156, !0),
        tanHalfFovY: (hh, bh) => hh.getFloat32(bh + 160, !0),
        viewportCss: (hh, bh, Bh) => hh.getFloat32(bh + 164 + 4 * Bh, !0),
        localVel: (hh, bh, Bh) => hh.getFloat32(bh + 172 + 4 * Bh, !0),
        actionDir: (hh, bh, Bh) => hh.getFloat32(bh + 184 + 4 * Bh, !0),
        localId: (hh, bh) => hh.getInt32(bh + 196, !0),
        playerFlags: (hh, bh) => hh.getUint32(bh + 200, !0),
        targetBlock: (hh, bh, Bh) => hh.getInt32(bh + 204 + 4 * Bh, !0),
        targetAdjacent: (hh, bh, Bh) => hh.getInt32(bh + 216 + 4 * Bh, !0),
        targetBlockId: (hh, bh) => hh.getUint32(bh + 228, !0),
        targetNormal: (hh, bh, Bh) => hh.getInt8(bh + 232 + 1 * Bh),
        targetFlags: (hh, bh) => hh.getUint8(bh + 235),
        pickedEntity: (hh, bh) => hh.getInt32(bh + 236, !0),
        breakingPos: (hh, bh, Bh) => hh.getInt32(bh + 240 + 4 * Bh, !0),
        breakingProgress: (hh, bh) => hh.getFloat32(bh + 252, !0),
        QJ: (hh, bh) => hh.getUint16(bh + 256, !0),
        selectedSlot: (hh, bh) => hh.getUint8(bh + 258),
        heldFlags: (hh, bh) => hh.getUint8(bh + 259),
        heldAttrVersion: (hh, bh) => hh.getUint32(bh + 260, !0),
        inventoryVersion: (hh, bh) => hh.getUint32(bh + 264, !0),
        effectsVersion: (hh, bh) => hh.getUint32(bh + 268, !0),
        entitiesVersion: (hh, bh) => hh.getUint32(bh + 272, !0),
        entRenderPtr: (hh, bh) => hh.getUint32(bh + 276, !0),
        entCapacity: (hh, bh) => hh.getUint32(bh + 280, !0),
        frameMs: (hh, bh) => hh.getFloat32(bh + 284, !0),
        fps: (hh, bh) => hh.getFloat32(bh + 288, !0),
        entVisPtr: (hh, bh) => hh.getUint32(bh + 292, !0),
        momentumFrac: (hh, bh) => hh.getFloat32(bh + 296, !0),
        chunkSlotsPtr: (hh, bh) => hh.getUint32(bh + 300, !0),
        chunkSlotsLen: (hh, bh) => hh.getUint32(bh + 304, !0),
        walkThroughPtr: (hh, bh) => hh.getUint32(bh + 308, !0),
        walkThroughLen: (hh, bh) => hh.getUint32(bh + 312, !0),
        audioViewPtr: (hh, bh) => hh.getUint32(bh + 316, !0),
        inventoryViewPtr: (hh, bh) => hh.getUint32(bh + 320, !0),
        eventOverflowGen: (hh, bh) => hh.getUint32(bh + 324, !0),
        eventOverflowMask: (hh, bh) => hh.getUint32(bh + 328, !0),
        promptEntity: (hh, bh) => hh.getInt32(bh + 332, !0),
        replayViewPtr: (hh, bh) => hh.getUint32(bh + 336, !0),
        slotIcon: (hh, bh) => hh.getUint32(bh + 340, !0),
        localDeaths: (hh, bh) => hh.getUint32(bh + 344, !0),
        cameraFar: (hh, bh) => hh.getFloat32(bh + 348, !0),
        gliderBoostFuel: (hh, bh) => hh.getUint32(bh + 352, !0),
        interactLabel: (hh, bh) => hh.getUint16(bh + 356, !0),
        interactIcon: (hh, bh) => hh.getUint16(bh + 358, !0)
      },
      jb = {
        BYTES: 16,
        voxelsPtr: (hh, bh) => hh.getUint32(bh + 0, !0),
        version: (hh, bh) => hh.getUint32(bh + 4, !0),
        generation: (hh, bh) => hh.getUint32(bh + 8, !0),
        held: (hh, bh) => hh.getUint32(bh + 12, !0)
      },
      eb = {
        BYTES: 64,
        listener: (hh, bh, Bh) => hh.getFloat64(bh + 0 + 8 * Bh, !0),
        forward: (hh, bh, Bh) => hh.getFloat32(bh + 24 + 4 * Bh, !0),
        up: (hh, bh, Bh) => hh.getFloat32(bh + 36 + 4 * Bh, !0),
        dropped: (hh, bh) => hh.getUint32(bh + 48, !0),
        unfollowed: (hh, bh) => hh.getUint32(bh + 52, !0),
        underwater: (hh, bh) => hh.getUint32(bh + 56, !0),
        waterNear: (hh, bh) => hh.getUint32(bh + 60, !0)
      },
      Gb = {
        BYTES: 8,
        item: (hh, bh) => hh.getUint16(bh + 0, !0),
        amount: (hh, bh) => hh.getUint16(bh + 2, !0),
        attrVersion: (hh, bh) => hh.getUint32(bh + 4, !0)
      },
      yb = {
        BYTES: 76,
        version: (hh, bh) => hh.getUint32(bh + 0, !0),
        state: (hh, bh) => hh.getUint8(bh + 4),
        cameraMode: (hh, bh) => hh.getUint8(bh + 5),
        pW: (hh, bh) => hh.getUint32(bh + 8, !0),
        totalTicks: (hh, bh) => hh.getUint32(bh + 12, !0),
        speed: (hh, bh) => hh.getFloat32(bh + 16, !0),
        markIn: (hh, bh) => hh.getUint32(bh + 20, !0),
        markOut: (hh, bh) => hh.getUint32(bh + 24, !0),
        editVersion: (hh, bh) => hh.getUint32(bh + 28, !0),
        drops: (hh, bh, Bh) => hh.getUint32(bh + 32 + 4 * Bh, !0)
      },
      Pb = {
        BYTES: 6,
        flags: (hh, bh) => hh.getUint8(bh + 0),
        harvestType: (hh, bh) => hh.getUint8(bh + 1),
        harvestLevel: (hh, bh) => hh.getUint8(bh + 2),
        attachedTop: (hh, bh) => hh.getUint16(bh + 4, !0)
      },
      rb = {
        BYTES: 3,
        flags: (hh, bh) => hh.getUint8(bh + 0),
        harvests: (hh, bh) => hh.getUint8(bh + 1),
        level: (hh, bh) => hh.getUint8(bh + 2)
      },
      Ub = {
        BYTES: 12,
        item: (hh, bh) => hh.getUint32(bh + 0, !0),
        amount: (hh, bh) => hh.getFloat64(bh + 4, !0)
      },
      Ab = {
        BYTES: 16,
        recipes: (hh, bh) => hh.getUint32(bh + 0, !0),
        ingredients: (hh, bh) => hh.getUint32(bh + 4, !0),
        craftAllTimes: (hh, bh) => hh.getUint32(bh + 8, !0),
        flags: (hh, bh) => hh.getUint32(bh + 12, !0)
      },
      Mb = {
        BYTES: 10,
        item: (hh, bh) => hh.getUint16(bh + 0, !0),
        recipe: (hh, bh) => hh.getUint16(bh + 2, !0),
        produces: (hh, bh) => hh.getUint16(bh + 4, !0),
        requires: (hh, bh) => hh.getUint16(bh + 6, !0),
        flags: (hh, bh) => hh.getUint8(bh + 8)
      },
      Eb = {
        BYTES: 4,
        amount: (hh, bh) => hh.getUint16(bh + 0, !0),
        items: (hh, bh) => hh.getUint16(bh + 2, !0)
      },
      ub = {
        BYTES: 8,
        amount: (hh, bh) => hh.getUint32(bh + 0, !0),
        item: (hh, bh) => hh.getUint16(bh + 4, !0),
        from: (hh, bh) => hh.getUint16(bh + 6, !0)
      },
      hB = {
        BYTES: 16,
        serverId: (hh, bh) => hh.getInt32(bh + 0, !0),
        len: (hh, bh) => hh.getUint32(bh + 4, !0),
        kind: (hh, bh) => hh.getUint16(bh + 8, !0),
        variation: (hh, bh) => hh.getUint16(bh + 10, !0),
        pose: (hh, bh) => hh.getUint8(bh + 12),
        meta: (hh, bh) => hh.getUint8(bh + 13),
        mesh: (hh, bh) => hh.getUint8(bh + 14),
        flags: (hh, bh) => hh.getUint8(bh + 15)
      },
      bB = {
        BYTES: 104,
        terrainOpaque: (hh, bh) => hh.getUint32(bh + 0, !0),
        terrainTransparent: (hh, bh) => hh.getUint32(bh + 4, !0),
        terrainPack: (hh, bh) => hh.getUint32(bh + 8, !0),
        earthSky: (hh, bh) => hh.getUint32(bh + 12, !0),
        skyMeshes: (hh, bh) => hh.getUint32(bh + 16, !0),
        regular: (hh, bh) => hh.getUint32(bh + 20, !0),
        thin: (hh, bh) => hh.getUint32(bh + 24, !0),
        line: (hh, bh) => hh.getUint32(bh + 28, !0),
        text: (hh, bh) => hh.getUint32(bh + 32, !0),
        particles: (hh, bh) => hh.getUint32(bh + 36, !0),
        terrainParts: (hh, bh) => hh.getUint32(bh + 40, !0),
        terrainCompiling: (hh, bh) => hh.getUint32(bh + 44, !0),
        ringCopiesMax: (hh, bh) => hh.getUint32(bh + 48, !0),
        ringBusyWrites: (hh, bh) => hh.getUint32(bh + 52, !0),
        glCalls: (hh, bh) => hh.getUint32(bh + 56, !0),
        glDraws: (hh, bh) => hh.getUint32(bh + 60, !0),
        glBufferBinds: (hh, bh) => hh.getUint32(bh + 64, !0),
        glRangeBinds: (hh, bh) => hh.getUint32(bh + 68, !0),
        glAttributes: (hh, bh) => hh.getUint32(bh + 72, !0),
        glUniforms: (hh, bh) => hh.getUint32(bh + 76, !0),
        glBufferWrites: (hh, bh) => hh.getUint32(bh + 80, !0),
        glBufferBytes: (hh, bh) => hh.getUint32(bh + 84, !0),
        glTextureUploads: (hh, bh) => hh.getUint32(bh + 88, !0),
        glTextureBytes: (hh, bh) => hh.getUint32(bh + 92, !0),
        glPrograms: (hh, bh) => hh.getUint32(bh + 96, !0),
        glTextureBinds: (hh, bh) => hh.getUint32(bh + 100, !0)
      },
      BB = {
        BYTES: 16,
        fov: (hh, bh) => hh.getFloat32(bh + 0, !0),
        baseFov: (hh, bh) => hh.getFloat32(bh + 4, !0),
        aspect: (hh, bh) => hh.getFloat32(bh + 8, !0),
        bodyHeading: (hh, bh) => hh.getFloat32(bh + 12, !0)
      },
      xB = {
        BYTES: 32,
        eye: (hh, bh, Bh) => hh.getFloat64(bh + 0 + 8 * Bh, !0),
        heading: (hh, bh) => hh.getFloat32(bh + 24, !0),
        pitch: (hh, bh) => hh.getFloat32(bh + 28, !0)
      },
      VB = {
        BYTES: 56,
        feet: (hh, bh, Bh) => hh.getFloat64(bh + 0 + 8 * Bh, !0),
        eyeHeight: (hh, bh) => hh.getFloat32(bh + 24, !0),
        heading: (hh, bh) => hh.getFloat32(bh + 28, !0),
        headingIsDrawn: (hh, bh) => hh.getUint32(bh + 32, !0),
        pitch: (hh, bh) => hh.getFloat32(bh + 36, !0),
        lookHeading: (hh, bh) => hh.getFloat32(bh + 40, !0),
        armourWorn: (hh, bh) => hh.getUint32(bh + 44, !0),
        opacity: (hh, bh) => hh.getFloat32(bh + 48, !0)
      },
      kB = 32,
      OB = 63,
      vB = {
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62
      };

    function ZB(hh, bh, Bh, xh, Vh) {
      var kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih;
      switch (hh) {
        case 32:
          return 4 === xh && (null === (kh = Vh.tickEnd) || void 0 === kh || kh.call(Vh, Xb.pW(bh, Bh)), !0);
        case 33:
          return 12 === xh && (null === (Oh = Vh.entitySpawned) || void 0 === Oh || Oh.call(Vh, Kb.serverId(bh, Bh), Kb.index(bh, Bh), Kb.kind(bh, Bh)), !0);
        case 34:
          return 12 === xh && (null === (vh = Vh.entityDespawned) || void 0 === vh || vh.call(Vh, Kb.serverId(bh, Bh), Kb.index(bh, Bh), Kb.kind(bh, Bh)), !0);
        case 39:
          return !(xh < 20) && (null === (Zh = Vh.changeBlockFail) || void 0 === Zh || Zh.call(Vh, mb.pos(bh, Bh, 0), mb.pos(bh, Bh, 1), mb.pos(bh, Bh, 2), mb.actual(bh, Bh), mb.dataLen(bh, Bh), Bh + 20, xh - 20), !0);
        case 46:
          return 0 === xh && (null === (Rh = Vh.changeBlockFailEnd) || void 0 === Rh || Rh.call(Vh), !0);
        case 48:
          return 20 === xh && (null === (nh = Vh.inventoryEvent) || void 0 === nh || nh.call(Vh, wb.what(bh, Bh), wb.value(bh, Bh), wb.pos(bh, Bh, 0), wb.pos(bh, Bh, 1), wb.pos(bh, Bh, 2), wb.block(bh, Bh)), !0);
        case 49:
          return 4 === xh && (null === (oh = Vh.heldItemChanged) || void 0 === oh || oh.call(Vh, lb.item(bh, Bh), lb.slot(bh, Bh)), !0);
        case 50:
          return 16 === xh && (null === (Wh = Vh.shotDamage) || void 0 === Wh || Wh.call(Vh, Cb.target(bh, Bh), Cb.damage(bh, Bh), Cb.distance(bh, Bh), Cb.crit(bh, Bh)), !0);
        case 51:
          return !(xh < 4) && (null === (Th = Vh.enchantOffer) || void 0 === Th || Th.call(Vh, ib.slot(bh, Bh), Bh + 4, xh - 4), !0);
        case 52:
          return !(xh < 20) && (null === (Hh = Vh.uiEvent) || void 0 === Hh || Hh.call(Vh, Yb.what(bh, Bh), Yb.value(bh, Bh), Yb.pos(bh, Bh, 0), Yb.pos(bh, Bh, 1), Yb.pos(bh, Bh, 2), Yb.block(bh, Bh), Bh + 20, xh - 20), !0);
        case 53:
          return 12 === xh && (null === (th = Vh.entityInfoChanged) || void 0 === th || th.call(Vh, Qb.serverId(bh, Bh), Qb.index(bh, Bh), Qb.what(bh, Bh)), !0);
        case 55:
          return 24 === xh && (null === (fh = Vh.chunkSlot) || void 0 === fh || fh.call(Vh, Lb.cx(bh, Bh), Lb.cy(bh, Bh), Lb.cz(bh, Bh), Lb.slot(bh, Bh), Lb.generation(bh, Bh), Lb.flags(bh, Bh)), !0);
        case 40:
          return 44 === xh && (null === (Xh = Vh.playSound) || void 0 === Xh || Xh.call(Vh, pb.pos(bh, Bh, 0), pb.pos(bh, Bh, 1), pb.pos(bh, Bh, 2), pb.sound(bh, Bh), pb.flags(bh, Bh), pb.handle(bh, Bh), pb.volume(bh, Bh), pb.rate(bh, Bh), pb.refDist(bh, Bh)), !0);
        case 41:
          return 28 === xh && (null === (Kh = Vh.soundPos) || void 0 === Kh || Kh.call(Vh, db.pos(bh, Bh, 0), db.pos(bh, Bh, 1), db.pos(bh, Bh, 2), db.handle(bh, Bh)), !0);
        case 42:
          return 16 === xh && (null === (mh = Vh.soundSet) || void 0 === mh || mh.call(Vh, Ib.handle(bh, Bh), Ib.volume(bh, Bh), Ib.rate(bh, Bh), Ib.refDist(bh, Bh)), !0);
        case 43:
          return 12 === xh && (null === (wh = Vh.soundFade) || void 0 === wh || wh.call(Vh, Jb.handle(bh, Bh), Jb.to(bh, Bh), Jb.ms(bh, Bh), Jb.flags(bh, Bh)), !0);
        case 44:
          return 4 === xh && (null === (lh = Vh.soundStop) || void 0 === lh || lh.call(Vh, Sb.handle(bh, Bh)), !0);
        case 45:
          return 0 === xh && (null === (Ch = Vh.soundReset) || void 0 === Ch || Ch.call(Vh), !0);
        case 56:
          return 8 === xh && (null === (ih = Vh.replayFailed) || void 0 === ih || ih.call(Vh, ab.reason(bh, Bh), ab.code(bh, Bh), ab.version(bh, Bh)), !0);
        case 57:
          return !(xh < 4) && (null === (Yh = Vh.replayOption) || void 0 === Yh || Yh.call(Vh, Nb.key(bh, Bh), Nb.tag(bh, Bh), Bh + 4, xh - 4), !0);
        case 58:
          return 16 === xh && (null === (Qh = Vh.replayFilePart) || void 0 === Qh || Qh.call(Vh, gb.save(bh, Bh), gb.index(bh, Bh), gb.ptr(bh, Bh), gb.len(bh, Bh)), !0);
        case 59:
          return 16 === xh && (null === (Lh = Vh.replayFileReady) || void 0 === Lh || Lh.call(Vh, Fb.save(bh, Bh), Fb.kind(bh, Bh), Fb.parts(bh, Bh), Fb.bytes(bh, Bh)), !0);
        case 60:
          return !(xh < 4) && (null === (ph = Vh.replayOpened) || void 0 === ph || ph.call(Vh, sb.totalTicks(bh, Bh), Bh + 4, xh - 4), !0);
        case 61:
          return !(xh < 24) && (null === (dh = Vh.replayUiEvent) || void 0 === dh || dh.call(Vh, qb.what(bh, Bh), qb.int(bh, Bh), qb.x(bh, Bh), qb.y(bh, Bh), Bh + 24, xh - 24), !0);
        case 62:
          return 8 === xh && (null === (Ih = Vh.recorderEvent) || void 0 === Ih || Ih.call(Vh, zb.what(bh, Bh), zb.kind(bh, Bh), zb.save(bh, Bh)), !0);
        default:
          return !1
      }
    }
    const RB = {
      SetChunkAddDistance: 2,
      WatchEntityInfo: 66,
      EventResync: 67,
      WatchPromptPick: 68,
      SetLocalDbId: 69,
      SetAltVeto: 128,
      EnchantOfferRequest: 130,
      ClearPickupDelay: 131,
      SyncOpMarker: 132,
      SetHooks: 133,
      SetPublicLobby: 144,
      ClickCodeBlock: 145,
      Send: 256,
      Leave: 257,
      SetPaused: 258,
      ParticleBurst: 320,
      ParticleStart: 321,
      ParticleUpdate: 322,
      ParticleStop: 323,
      ParticleEmitPoints: 324,
      ParticleStopAll: 325,
      InstancePool: 384,
      InstanceCommit: 385,
      GameMeshCreate: 386,
      GameMeshSet: 387,
      GameMeshDispose: 388,
      SetNametagOffset: 389,
      SetFacingTolerance: 390,
      SetGroundArrowStyle: 391,
      InstancePoolDispose: 392,
      MobModel: 393,
      MobModelSet: 394,
      MobModelDispose: 398,
      CosmeticModel: 399,
      SetLavaLights: 400,
      ThirdPersonFor: 448,
      FreecamMove: 450,
      ScriptedRelease: 451,
      SetZoom: 452,
      SwapZoom: 453,
      FreecamCmd: 454,
      SecondCentres: 455,
      SetCameraFar: 456,
      HighlightCell: 457,
      CameraTurn: 458,
      PredictFollowTarget: 459,
      RecorderOption: 530,
      RecorderFlyingText: 531,
      RecorderPlayerKilled: 532,
      RecorderKillfeed: 533,
      Respawn: 576,
      BindCustomButtonKeys: 577,
      PressCustomButton: 578,
      PadMove: 579
    };
    let nB = new Uint8Array(0);

    function oB(hh) {
      return nB.buffer !== hh.buffer && (nB = new Uint8Array(hh.buffer)), nB
    }

    function WB(hh, bh, Bh) {
      const xh = hh.wW(66, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint8(xh + 0, Bh), !0
    }

    function TB(hh, bh, Bh) {
      const xh = hh.wW(67, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function HB(hh, bh, Bh) {
      const xh = hh.wW(68, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint8(xh + 0, Bh), !0
    }

    function tB(hh, bh, Bh, xh) {
      const Vh = hh.wW(69, bh, 4 + xh.length);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setUint8(Vh + 0, Bh), oB(kh).set(xh, kh.byteOffset + Vh + 4), !0
    }

    function fB(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(128, bh, 4 + Vh.length);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setUint8(kh + 0, Bh), Oh.setUint16(kh + 2, xh, !0), oB(Oh).set(Vh, Oh.byteOffset + kh + 4), !0
    }

    function XB(hh, bh, Bh) {
      const xh = hh.wW(131, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setInt32(xh + 0, Bh, !0), !0
    }

    function KB(hh, bh, Bh) {
      const xh = hh.wW(132, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function mB(hh, bh, Bh) {
      const xh = hh.wW(133, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function wB(hh, bh, Bh) {
      const xh = hh.wW(144, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint8(xh + 0, Bh), !0
    }

    function lB(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(145, bh, 12);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setInt32(kh + 0, Bh, !0), Oh.setInt32(kh + 4, xh, !0), Oh.setInt32(kh + 8, Vh, !0), !0
    }

    function CB(hh, bh, Bh, xh) {
      const Vh = hh.wW(256, bh, 4 + xh.length);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setUint16(Vh + 0, Bh, !0), oB(kh).set(xh, kh.byteOffset + Vh + 4), !0
    }

    function iB(hh, bh, Bh) {
      const xh = hh.wW(258, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint8(xh + 0, Bh), !0
    }

    function YB(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
      const Rh = hh.wW(320, bh, 48 + Zh.length);
      if (Rh < 0) return !1;
      const nh = hh.view;
      nh.setUint32(Rh + 0, Bh, !0), nh.setUint16(Rh + 4, xh, !0), nh.setUint16(Rh + 6, Vh, !0), nh.setUint32(Rh + 8, kh, !0);
      for (let oh = 0; oh < 3; oh++) nh.setFloat64(Rh + 12 + 8 * oh, Oh[oh], !0);
      for (let oh = 0; oh < 3; oh++) nh.setFloat32(Rh + 36 + 4 * oh, vh[oh], !0);
      return oB(nh).set(Zh, nh.byteOffset + Rh + 48), !0
    }

    function QB(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
      const Rh = hh.wW(321, bh, 48 + Zh.length);
      if (Rh < 0) return !1;
      const nh = hh.view;
      nh.setUint32(Rh + 0, Bh, !0), nh.setInt32(Rh + 4, xh, !0), nh.setUint16(Rh + 8, Vh, !0), nh.setUint16(Rh + 10, kh, !0);
      for (let oh = 0; oh < 3; oh++) nh.setFloat64(Rh + 12 + 8 * oh, Oh[oh], !0);
      for (let oh = 0; oh < 3; oh++) nh.setFloat32(Rh + 36 + 4 * oh, vh[oh], !0);
      return oB(nh).set(Zh, nh.byteOffset + Rh + 48), !0
    }

    function LB(hh, bh, Bh, xh, Vh, kh, Oh) {
      const vh = hh.wW(322, bh, 44 + Oh.length);
      if (vh < 0) return !1;
      const Zh = hh.view;
      Zh.setUint32(vh + 0, Bh, !0), Zh.setUint32(vh + 4, xh, !0);
      for (let Rh = 0; Rh < 3; Rh++) Zh.setFloat64(vh + 8 + 8 * Rh, Vh[Rh], !0);
      for (let Rh = 0; Rh < 3; Rh++) Zh.setFloat32(vh + 32 + 4 * Rh, kh[Rh], !0);
      return oB(Zh).set(Oh, Zh.byteOffset + vh + 44), !0
    }

    function pB(hh, bh, Bh) {
      const xh = hh.wW(323, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function dB(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.wW(324, bh, 32 + kh.length);
      if (Oh < 0) return !1;
      const vh = hh.view;
      vh.setUint32(Oh + 0, Bh, !0), vh.setUint32(Oh + 4, xh, !0);
      for (let Zh = 0; Zh < 3; Zh++) vh.setFloat64(Oh + 8 + 8 * Zh, Vh[Zh], !0);
      return oB(vh).set(kh, vh.byteOffset + Oh + 32), !0
    }

    function IB(hh, bh) {
      return !(hh.wW(325, bh, 0) < 0)
    }

    function JB(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.wW(384, bh, 16);
      if (Oh < 0) return !1;
      const vh = hh.view;
      return vh.setUint32(Oh + 0, Bh, !0), vh.setUint32(Oh + 4, xh, !0), vh.setFloat32(Oh + 8, Vh, !0), vh.setFloat32(Oh + 12, kh, !0), !0
    }

    function SB(hh, bh, Bh, xh, Vh, kh, Oh) {
      const vh = hh.wW(385, bh, 36 + Oh.length);
      if (vh < 0) return !1;
      const Zh = hh.view;
      Zh.setUint32(vh + 0, Bh, !0), Zh.setUint32(vh + 4, xh, !0);
      for (let Rh = 0; Rh < 3; Rh++) Zh.setFloat64(vh + 8 + 8 * Rh, Vh[Rh], !0);
      return Zh.setUint32(vh + 32, kh, !0), oB(Zh).set(Oh, Zh.byteOffset + vh + 36), !0
    }

    function aB(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
      const Rh = hh.wW(386, bh, 56 + Zh.length);
      if (Rh < 0) return !1;
      const nh = hh.view;
      nh.setUint32(Rh + 0, Bh, !0), nh.setUint8(Rh + 4, xh);
      for (let oh = 0; oh < 4; oh++) nh.setFloat32(Rh + 8 + 4 * oh, Vh[oh], !0);
      for (let oh = 0; oh < 3; oh++) nh.setFloat64(Rh + 24 + 8 * oh, kh[oh], !0);
      return nh.setUint32(Rh + 48, Oh, !0), nh.setUint32(Rh + 52, vh, !0), oB(nh).set(Zh, nh.byteOffset + Rh + 56), !0
    }

    function NB(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
      const Rh = hh.wW(387, bh, 56);
      if (Rh < 0) return !1;
      const nh = hh.view;
      nh.setUint32(Rh + 0, Bh, !0), nh.setUint16(Rh + 4, xh, !0), nh.setUint8(Rh + 6, Vh);
      for (let oh = 0; oh < 3; oh++) nh.setFloat64(Rh + 8 + 8 * oh, kh[oh], !0);
      for (let oh = 0; oh < 2; oh++) nh.setFloat32(Rh + 32 + 4 * oh, Oh[oh], !0);
      nh.setFloat32(Rh + 40, vh, !0);
      for (let oh = 0; oh < 3; oh++) nh.setFloat32(Rh + 44 + 4 * oh, Zh[oh], !0);
      return !0
    }

    function gB(hh, bh, Bh) {
      const xh = hh.wW(388, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function FB(hh, bh, Bh, xh) {
      const Vh = hh.wW(389, bh, 8);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setInt32(Vh + 0, Bh, !0), kh.setFloat32(Vh + 4, xh, !0), !0
    }

    function sB(hh, bh, Bh, xh) {
      const Vh = hh.wW(390, bh, 8);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setInt32(Vh + 0, Bh, !0), kh.setFloat32(Vh + 4, xh, !0), !0
    }

    function qB(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.wW(391, bh, 12);
      if (Oh < 0) return !1;
      const vh = hh.view;
      return vh.setFloat32(Oh + 0, Bh, !0), vh.setFloat32(Oh + 4, xh, !0), vh.setUint8(Oh + 8, Vh), vh.setUint8(Oh + 9, kh), !0
    }

    function zB(hh, bh, Bh) {
      const xh = hh.wW(392, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function cB(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(393, bh, 12);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setUint32(kh + 0, Bh, !0), Oh.setUint16(kh + 4, xh, !0), Oh.setFloat32(kh + 8, Vh, !0), !0
    }

    function DB(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh) {
      const Th = hh.wW(394, bh, 60 + Wh.length);
      if (Th < 0) return !1;
      const Hh = hh.view;
      Hh.setUint32(Th + 0, Bh, !0), Hh.setUint16(Th + 4, xh, !0), Hh.setUint8(Th + 6, Vh), Hh.setUint8(Th + 7, kh);
      for (let th = 0; th < 3; th++) Hh.setFloat64(Th + 8 + 8 * th, Oh[th], !0);
      Hh.setFloat32(Th + 32, vh, !0), Hh.setInt32(Th + 36, Zh, !0);
      for (let th = 0; th < 3; th++) Hh.setFloat32(Th + 40 + 4 * th, Rh[th], !0);
      return Hh.setFloat32(Th + 52, nh, !0), Hh.setFloat32(Th + 56, oh, !0), oB(Hh).set(Wh, Hh.byteOffset + Th + 60), !0
    }

    function jB(hh, bh, Bh) {
      const xh = hh.wW(398, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setUint32(xh + 0, Bh, !0), !0
    }

    function eB(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(399, bh, 12);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setUint32(kh + 0, Bh, !0), Oh.setUint32(kh + 4, xh, !0), Oh.setFloat32(kh + 8, Vh, !0), !0
    }

    function GB(hh, bh, Bh) {
      const xh = hh.wW(400, bh, 128);
      if (xh < 0) return !1;
      const Vh = hh.view;
      for (let kh = 0; kh < 32; kh++) Vh.setFloat32(xh + 0 + 4 * kh, Bh[kh], !0);
      return !0
    }

    function yB(hh, bh, Bh) {
      const xh = hh.wW(448, bh, 4);
      if (xh < 0) return !1;
      return hh.view.setFloat32(xh + 0, Bh, !0), !0
    }

    function PB(hh, bh, Bh, xh) {
      const Vh = hh.wW(450, bh, 12);
      if (Vh < 0) return !1;
      const kh = hh.view;
      for (let Oh = 0; Oh < 2; Oh++) kh.setFloat32(Vh + 0 + 4 * Oh, Bh[Oh], !0);
      return kh.setUint8(Vh + 8, xh), !0
    }

    function rB(hh, bh, Bh, xh) {
      const Vh = hh.wW(452, bh, 8);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setFloat32(Vh + 0, Bh, !0), kh.setUint8(Vh + 4, xh), !0
    }

    function UB(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(454, bh, 4);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setUint8(kh + 0, Bh), Oh.setUint8(kh + 1, xh), Oh.setUint8(kh + 2, Vh), !0
    }

    function AB(hh, bh, Bh, xh) {
      const Vh = hh.wW(455, bh, 40);
      if (Vh < 0) return !1;
      const kh = hh.view;
      for (let Oh = 0; Oh < 9; Oh++) kh.setInt32(Vh + 0 + 4 * Oh, Bh[Oh], !0);
      return kh.setUint32(Vh + 36, xh, !0), !0
    }

    function MB(hh, bh, Bh, xh) {
      const Vh = hh.wW(456, bh, 8);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setFloat32(Vh + 0, Bh, !0), kh.setUint8(Vh + 4, xh), !0
    }

    function EB(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(457, bh, 16);
      if (kh < 0) return !1;
      const Oh = hh.view;
      for (let vh = 0; vh < 3; vh++) Oh.setInt32(kh + 0 + 4 * vh, Bh[vh], !0);
      for (let vh = 0; vh < 3; vh++) Oh.setInt8(kh + 12 + 1 * vh, xh[vh]);
      return Oh.setUint8(kh + 15, Vh), !0
    }

    function uB(hh, bh, Bh, xh) {
      const Vh = hh.wW(458, bh, 16);
      if (Vh < 0) return !1;
      const kh = hh.view;
      for (let Oh = 0; Oh < 3; Oh++) kh.setFloat32(Vh + 0 + 4 * Oh, Bh[Oh], !0);
      return kh.setFloat32(Vh + 12, xh, !0), !0
    }

    function hx(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(459, bh, 12);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setInt32(kh + 0, Bh, !0), Oh.setUint32(kh + 4, xh, !0), Oh.setUint8(kh + 8, Vh), !0
    }

    function bx(hh, bh, Bh, xh) {
      const Vh = hh.wW(530, bh, 4 + xh.length);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setUint8(Vh + 0, Bh), oB(kh).set(xh, kh.byteOffset + Vh + 4), !0
    }

    function Bx(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.wW(531, bh, 12 + kh.length);
      if (Oh < 0) return !1;
      const vh = hh.view;
      return vh.setFloat32(Oh + 0, Bh, !0), vh.setFloat32(Oh + 4, xh, !0), vh.setUint32(Oh + 8, Vh, !0), oB(vh).set(kh, vh.byteOffset + Oh + 12), !0
    }

    function xx(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.wW(532, bh, 12 + kh.length);
      if (Oh < 0) return !1;
      const vh = hh.view;
      return vh.setInt32(Oh + 0, Bh, !0), vh.setInt32(Oh + 4, xh, !0), vh.setUint32(Oh + 8, Vh, !0), oB(vh).set(kh, vh.byteOffset + Oh + 12), !0
    }

    function Vx(hh, bh, Bh, xh, Vh) {
      const kh = hh.wW(533, bh, 8 + Vh.length);
      if (kh < 0) return !1;
      const Oh = hh.view;
      return Oh.setInt32(kh + 0, Bh, !0), Oh.setInt32(kh + 4, xh, !0), oB(Oh).set(Vh, Oh.byteOffset + kh + 8), !0
    }

    function kx(hh, bh) {
      return !(hh.wW(576, bh, 0) < 0)
    }

    function Ox(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.wW(577, bh, 36 + kh.length);
      if (Oh < 0) return !1;
      const vh = hh.view;
      vh.setUint8(Oh + 0, Bh);
      for (let Zh = 0; Zh < 16; Zh++) vh.setUint8(Oh + 4 + 1 * Zh, xh[Zh]);
      for (let Zh = 0; Zh < 16; Zh++) vh.setUint8(Oh + 20 + 1 * Zh, Vh[Zh]);
      return oB(vh).set(kh, vh.byteOffset + Oh + 36), !0
    }

    function vx(hh, bh, Bh, xh) {
      const Vh = hh.wW(578, bh, 4 + xh.length);
      if (Vh < 0) return !1;
      const kh = hh.view;
      return kh.setUint8(Vh + 0, Bh), oB(kh).set(xh, kh.byteOffset + Vh + 4), !0
    }

    function Zx(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
      const Zh = hh.wW(579, bh, 36);
      if (Zh < 0) return !1;
      const Rh = hh.view;
      return Rh.setFloat64(Zh + 0, Bh, !0), Rh.setFloat64(Zh + 8, xh, !0), Rh.setFloat64(Zh + 16, Vh, !0), Rh.setFloat64(Zh + 24, kh, !0), Rh.setUint16(Zh + 32, Oh, !0), Rh.setUint8(Zh + 34, vh), !0
    }
    class Rx {
      constructor(hh, bh) {
        this.core = hh, this.afterCall = bh
      }
      canModify(hh, bh, Bh) {
        const xh = this.core.x_(hh, bh, Bh);
        return this.afterCall(), xh
      }
      terrainBlocked(hh, bh, Bh, xh, Vh) {
        const kh = this.core.yhh(hh, bh, Bh, xh, Vh);
        return this.afterCall(), kh
      }
      rW(hh, bh, Bh, xh) {
        const Vh = this.core.Chh(hh, bh, Bh, xh);
        return this.afterCall(), Vh
      }
      blockData(hh, bh, Bh) {
        const xh = this.core.W8(hh, bh, Bh);
        return this.afterCall(), xh
      }
      cameraSweep(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = this.core.b_(hh, bh, Bh, xh, Vh, kh, Oh);
        return this.afterCall(), vh
      }
      hasServerTarget(hh) {
        const bh = this.core.r_(hh);
        return this.afterCall(), bh
      }
      entityInteractable(hh) {
        const bh = this.core.J_(hh);
        return this.afterCall(), bh
      }
      entityCrouching(hh) {
        const bh = this.core.Q_(hh);
        return this.afterCall(), bh
      }
      entityDrawn(hh) {
        const bh = this.core.L_(hh);
        return this.afterCall(), bh
      }
      predictServerPosition(hh, bh, Bh, xh) {
        const Vh = this.core.Ohh(hh, bh, Bh, xh);
        return this.afterCall(), Vh
      }
      setOtherEntitySetting(hh, bh, Bh) {
        const xh = this.core.phh(hh, bh, Bh);
        return this.afterCall(), xh
      }
      entityInfoBatch(hh) {
        const bh = this.core.p_(hh);
        return this.afterCall(), bh
      }
      entityName(hh) {
        const bh = this.core.S_(hh);
        return this.afterCall(), bh
      }
      hasEffect(hh, bh) {
        const Bh = this.core.P_(hh, bh);
        return this.afterCall(), Bh
      }
      scratchPtr() {
        const hh = this.core.Khh();
        return this.afterCall(), hh
      }
      invSwap(hh, bh) {
        const Bh = this.core.K4(hh, bh);
        return this.afterCall(), Bh
      }
      invMove(hh, bh, Bh) {
        const xh = this.core.Y1(hh, bh, Bh);
        return this.afterCall(), xh
      }
      invQuickMove(hh, bh, Bh, xh) {
        const Vh = this.core.o4(hh, bh, Bh, xh);
        return this.afterCall(), Vh
      }
      invRemove(hh, bh, Bh) {
        const xh = this.core.W4(hh, bh, Bh);
        return this.afterCall(), xh
      }
      invEnchant(hh, bh, Bh, xh, Vh) {
        const kh = this.core.E_(hh, bh, Bh, xh, Vh);
        return this.afterCall(), kh
      }
      craft(hh, bh, Bh) {
        const xh = this.core.craft(hh, bh, Bh);
        return this.afterCall(), xh
      }
      salvage(hh, bh, Bh) {
        const xh = this.core.salvage(hh, bh, Bh);
        return this.afterCall(), xh
      }
      selectSlot(hh) {
        const bh = this.core.mhh(hh);
        return this.afterCall(), bh
      }
      closeChest() {
        const hh = this.core.k_();
        return this.afterCall(), hh
      }
      itemAttributesBatch(hh) {
        const bh = this.core.q4(hh);
        return this.afterCall(), bh
      }
      itemNames() {
        const hh = this.core.oN();
        return this.afterCall(), hh
      }
      blockProps() {
        const hh = this.core.h_();
        return this.afterCall(), hh
      }
      itemProps() {
        const hh = this.core.Z2();
        return this.afterCall(), hh
      }
      salvageRecipe(hh) {
        const bh = this.core.Xhh(hh);
        return this.afterCall(), bh
      }
      craftingView(hh, bh, Bh) {
        const xh = this.core.T_(hh, bh, Bh);
        return this.afterCall(), xh
      }
      directorView() {
        const hh = this.core.i_();
        return this.afterCall(), hh
      }
      directorDefaultPose() {
        const hh = this.core.f_();
        return this.afterCall(), hh
      }
      directorEntity(hh) {
        const bh = this.core.m_(hh);
        return this.afterCall(), bh
      }
      directorPose(hh, bh, Bh, xh, Vh, kh) {
        const Oh = this.core.l_(hh, bh, Bh, xh, Vh, kh);
        return this.afterCall(), Oh
      }
      passTimings(hh) {
        const bh = this.core.Bhh(hh);
        return this.afterCall(), bh
      }
      drawCensus() {
        const hh = this.core.Y_();
        return this.afterCall(), hh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);