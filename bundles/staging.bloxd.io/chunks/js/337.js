export const id = 337;
export const ids = [337];
export const modules = {
  43524: (EE, mE, XE) => {
    XE.d(mE, {
      $d: () => Zm,
      $f: () => lu,
      Ae: () => MX,
      Af: () => sX,
      Ag: () => rX,
      B: () => km,
      Bc: () => Vm,
      Bd: () => bE,
      Be: () => ZX,
      Bg: () => JX,
      Cb: () => Lm,
      Cg: () => YX,
      D: () => cE,
      Df: () => SX,
      Eb: () => Um,
      F: () => Om,
      Fc: () => wE,
      Fd: () => fE,
      Fe: () => kX,
      Gb: () => OE,
      Gc: () => VE,
      Gg: () => LX,
      Hd: () => BE,
      Hf: () => QX,
      J: () => QE,
      Jb: () => PE,
      Je: () => fX,
      Jf: () => mu,
      K: () => iE,
      Kb: () => om,
      Kc: () => rm,
      Kg: () => eX,
      Lc: () => um,
      Ld: () => gE,
      M: () => SE,
      Md: () => KE,
      N: () => Gm,
      Nb: () => ZE,
      Nd: () => Mm,
      Ne: () => gX,
      Nf: () => Du,
      Oc: () => Im,
      Q: () => LE,
      Qc: () => zE,
      Qd: () => DE,
      Qe: () => KX,
      Qf: () => uu,
      Rb: () => mX,
      Rc: () => qm,
      Sb: () => sE,
      Sd: () => CE,
      Te: () => tX,
      U: () => vE,
      Uf: () => pu,
      Vc: () => Dm,
      Vd: () => Am,
      Ve: () => BX,
      W: () => Cu,
      Wb: () => aE,
      Xc: () => Xm,
      Xd: () => Ym,
      Xf: () => Xu,
      Yd: () => FE,
      Ye: () => FX,
      Yf: () => Ou,
      Z: () => EX,
      Zc: () => jE,
      _b: () => dE,
      _d: () => cm,
      _e: () => RX,
      ab: () => rE,
      bd: () => TE,
      be: () => Fm,
      cc: () => mm,
      cf: () => vX,
      d: () => pE,
      dg: () => dX,
      e: () => lE,
      eb: () => am,
      ee: () => Em,
      eg: () => HX,
      f: () => HE,
      fb: () => tm,
      fd: () => uE,
      ff: () => GX,
      gb: () => kE,
      gc: () => em,
      ge: () => tE,
      gg: () => PX,
      h: () => WE,
      he: () => GE,
      i: () => CX,
      ic: () => YE,
      jd: () => hE,
      jf: () => wX,
      jg: () => aX,
      kb: () => dm,
      kc: () => RE,
      kd: () => lm,
      kg: () => xX,
      l: () => DX,
      lb: () => xE,
      le: () => yE,
      lg: () => NX,
      md: () => AE,
      me: () => IE,
      mg: () => TX,
      nb: () => OX,
      nc: () => pm,
      ne: () => qX,
      nf: () => qu,
      o: () => UE,
      oc: () => oE,
      od: () => eE,
      pb: () => pX,
      qe: () => Uu,
      qg: () => VX,
      rc: () => JE,
      rf: () => jX,
      s: () => wm,
      sb: () => NE,
      sd: () => ME,
      se: () => Eu,
      sg: () => AX,
      td: () => lX,
      tg: () => WX,
      uf: () => iX,
      vc: () => Cm,
      ve: () => oX,
      w: () => nm,
      wb: () => uX,
      xd: () => UX,
      xf: () => zX,
      xg: () => hX,
      y: () => nE,
      yb: () => XX,
      yc: () => qE,
      ye: () => bX,
      yg: () => yX,
      ze: () => nX
    });
    const uE = -2147483648,
      OE = 12,
      pE = 12,
      lE = 4095,
      UE = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      DE = {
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
      qE = {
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
      CE = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      IE = {
        Alive: 16
      },
      cE = 32,
      LE = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      ME = {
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
      eE = 4294967295,
      AE = 0,
      PE = 4294967295,
      oE = 4,
      JE = 123,
      TE = -2147483648,
      yE = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      bE = 51,
      HE = 5,
      hE = 4294967295,
      jE = 4294967295,
      zE = 128,
      QE = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      SE = 16,
      iE = 255,
      sE = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      RE = {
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
      BE = {
        Hotbar: 256,
        Drop: 257
      },
      fE = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      KE = {
        Rate: 0,
        Gyro: 1
      },
      gE = {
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
      WE = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      xE = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      NE = {
        LookPointed: 1,
        Held: 2
      },
      FE = 3,
      wE = {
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
      GE = {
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
      vE = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      nE = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      VE = {
        Stackable: 1
      },
      YE = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      kE = {
        Detail: 1,
        RoomForOne: 2
      },
      rE = {
        HaveIngredients: 1,
        Listed: 2
      },
      ZE = {
        HasOpts: 1
      },
      dE = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      aE = {
        Up: 1,
        Down: 2
      },
      tE = {
        TwoD: 1,
        Loop: 2
      },
      Em = {
        StopAfter: 1
      },
      mm = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      Xm = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      um = 255,
      Om = 65535,
      pm = 255,
      lm = 65535,
      Um = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      Dm = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      qm = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      Cm = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      Im = 4294967295,
      cm = 4294967295,
      Lm = 255,
      Mm = {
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
      em = {
        critical: 123
      },
      Am = 4294967295,
      Pm = {
        BYTES: 4,
        KI: (EE, mE) => EE.getUint32(mE + 0, !0)
      },
      om = {
        BYTES: 12,
        serverId: (EE, mE) => EE.getInt32(mE + 0, !0),
        index: (EE, mE) => EE.getUint32(mE + 4, !0),
        kind: (EE, mE) => EE.getUint16(mE + 8, !0)
      },
      Jm = {
        BYTES: 20,
        pos: (EE, mE, XE) => EE.getInt32(mE + 0 + 4 * XE, !0),
        actual: (EE, mE) => EE.getUint32(mE + 12, !0),
        dataLen: (EE, mE) => EE.getUint32(mE + 16, !0)
      },
      Tm = {
        BYTES: 20,
        what: (EE, mE) => EE.getUint8(mE + 0),
        value: (EE, mE) => EE.getInt16(mE + 2, !0),
        pos: (EE, mE, XE) => EE.getInt32(mE + 4 + 4 * XE, !0),
        block: (EE, mE) => EE.getUint32(mE + 16, !0)
      },
      ym = {
        BYTES: 4,
        item: (EE, mE) => EE.getUint16(mE + 0, !0),
        slot: (EE, mE) => EE.getUint8(mE + 2)
      },
      bm = {
        BYTES: 16,
        target: (EE, mE) => EE.getInt32(mE + 0, !0),
        damage: (EE, mE) => EE.getFloat32(mE + 4, !0),
        distance: (EE, mE) => EE.getFloat32(mE + 8, !0),
        crit: (EE, mE) => EE.getUint8(mE + 12)
      },
      Hm = {
        BYTES: 4,
        slot: (EE, mE) => EE.getUint16(mE + 0, !0)
      },
      hm = {
        BYTES: 20,
        what: (EE, mE) => EE.getUint8(mE + 0),
        value: (EE, mE) => EE.getInt16(mE + 2, !0),
        pos: (EE, mE, XE) => EE.getInt32(mE + 4 + 4 * XE, !0),
        block: (EE, mE) => EE.getUint32(mE + 16, !0)
      },
      jm = {
        BYTES: 12,
        serverId: (EE, mE) => EE.getInt32(mE + 0, !0),
        index: (EE, mE) => EE.getUint32(mE + 4, !0),
        what: (EE, mE) => EE.getUint16(mE + 8, !0)
      },
      zm = {
        BYTES: 24,
        cx: (EE, mE) => EE.getInt32(mE + 0, !0),
        cy: (EE, mE) => EE.getInt32(mE + 4, !0),
        cz: (EE, mE) => EE.getInt32(mE + 8, !0),
        slot: (EE, mE) => EE.getUint32(mE + 12, !0),
        generation: (EE, mE) => EE.getUint32(mE + 16, !0),
        flags: (EE, mE) => EE.getUint32(mE + 20, !0)
      },
      Qm = {
        BYTES: 44,
        pos: (EE, mE, XE) => EE.getFloat64(mE + 0 + 8 * XE, !0),
        sound: (EE, mE) => EE.getUint16(mE + 24, !0),
        flags: (EE, mE) => EE.getUint16(mE + 26, !0),
        handle: (EE, mE) => EE.getUint32(mE + 28, !0),
        volume: (EE, mE) => EE.getFloat32(mE + 32, !0),
        rate: (EE, mE) => EE.getFloat32(mE + 36, !0),
        refDist: (EE, mE) => EE.getFloat32(mE + 40, !0)
      },
      Sm = {
        BYTES: 28,
        pos: (EE, mE, XE) => EE.getFloat64(mE + 0 + 8 * XE, !0),
        handle: (EE, mE) => EE.getUint32(mE + 24, !0)
      },
      im = {
        BYTES: 16,
        handle: (EE, mE) => EE.getUint32(mE + 0, !0),
        volume: (EE, mE) => EE.getFloat32(mE + 4, !0),
        rate: (EE, mE) => EE.getFloat32(mE + 8, !0),
        refDist: (EE, mE) => EE.getFloat32(mE + 12, !0)
      },
      sm = {
        BYTES: 12,
        handle: (EE, mE) => EE.getUint32(mE + 0, !0),
        to: (EE, mE) => EE.getFloat32(mE + 4, !0),
        ms: (EE, mE) => EE.getUint16(mE + 8, !0),
        flags: (EE, mE) => EE.getUint16(mE + 10, !0)
      },
      Rm = {
        BYTES: 4,
        handle: (EE, mE) => EE.getUint32(mE + 0, !0)
      },
      Bm = {
        BYTES: 8,
        reason: (EE, mE) => EE.getUint8(mE + 0),
        code: (EE, mE) => EE.getUint8(mE + 1),
        version: (EE, mE) => EE.getUint32(mE + 4, !0)
      },
      fm = {
        BYTES: 4,
        key: (EE, mE) => EE.getUint8(mE + 0),
        tag: (EE, mE) => EE.getUint8(mE + 1)
      },
      Km = {
        BYTES: 16,
        save: (EE, mE) => EE.getUint32(mE + 0, !0),
        index: (EE, mE) => EE.getUint32(mE + 4, !0),
        ptr: (EE, mE) => EE.getUint32(mE + 8, !0),
        len: (EE, mE) => EE.getUint32(mE + 12, !0)
      },
      gm = {
        BYTES: 16,
        save: (EE, mE) => EE.getUint32(mE + 0, !0),
        kind: (EE, mE) => EE.getUint8(mE + 4),
        parts: (EE, mE) => EE.getUint32(mE + 8, !0),
        bytes: (EE, mE) => EE.getUint32(mE + 12, !0)
      },
      Wm = {
        BYTES: 4,
        totalTicks: (EE, mE) => EE.getUint32(mE + 0, !0)
      },
      xm = {
        BYTES: 24,
        what: (EE, mE) => EE.getUint8(mE + 0),
        int: (EE, mE) => EE.getInt32(mE + 4, !0),
        x: (EE, mE) => EE.getFloat64(mE + 8, !0),
        y: (EE, mE) => EE.getFloat64(mE + 16, !0)
      },
      Nm = {
        BYTES: 8,
        what: (EE, mE) => EE.getUint8(mE + 0),
        kind: (EE, mE) => EE.getUint8(mE + 1),
        save: (EE, mE) => EE.getUint32(mE + 4, !0)
      },
      Fm = {
        BYTES: 4,
        iD: (EE, mE) => EE.getUint16(mE + 0, !0)
      },
      wm = {
        BYTES: 360,
        eye: (EE, mE, XE) => EE.getFloat64(mE + 0 + 8 * XE, !0),
        localPos: (EE, mE, XE) => EE.getFloat64(mE + 24 + 8 * XE, !0),
        FmE: (EE, mE, XE) => EE.getFloat64(mE + 48 + 8 * XE, !0),
        viewProj: (EE, mE, XE) => EE.getFloat32(mE + 72 + 4 * XE, !0),
        origin: (EE, mE, XE) => EE.getInt32(mE + 136 + 4 * XE, !0),
        heading: (EE, mE) => EE.getFloat32(mE + 148, !0),
        pitch: (EE, mE) => EE.getFloat32(mE + 152, !0),
        tanHalfFovX: (EE, mE) => EE.getFloat32(mE + 156, !0),
        tanHalfFovY: (EE, mE) => EE.getFloat32(mE + 160, !0),
        viewportCss: (EE, mE, XE) => EE.getFloat32(mE + 164 + 4 * XE, !0),
        localVel: (EE, mE, XE) => EE.getFloat32(mE + 172 + 4 * XE, !0),
        actionDir: (EE, mE, XE) => EE.getFloat32(mE + 184 + 4 * XE, !0),
        localId: (EE, mE) => EE.getInt32(mE + 196, !0),
        playerFlags: (EE, mE) => EE.getUint32(mE + 200, !0),
        targetBlock: (EE, mE, XE) => EE.getInt32(mE + 204 + 4 * XE, !0),
        targetAdjacent: (EE, mE, XE) => EE.getInt32(mE + 216 + 4 * XE, !0),
        targetBlockId: (EE, mE) => EE.getUint32(mE + 228, !0),
        targetNormal: (EE, mE, XE) => EE.getInt8(mE + 232 + 1 * XE),
        targetFlags: (EE, mE) => EE.getUint8(mE + 235),
        pickedEntity: (EE, mE) => EE.getInt32(mE + 236, !0),
        breakingPos: (EE, mE, XE) => EE.getInt32(mE + 240 + 4 * XE, !0),
        breakingProgress: (EE, mE) => EE.getFloat32(mE + 252, !0),
        bK: (EE, mE) => EE.getUint16(mE + 256, !0),
        selectedSlot: (EE, mE) => EE.getUint8(mE + 258),
        heldFlags: (EE, mE) => EE.getUint8(mE + 259),
        heldAttrVersion: (EE, mE) => EE.getUint32(mE + 260, !0),
        inventoryVersion: (EE, mE) => EE.getUint32(mE + 264, !0),
        effectsVersion: (EE, mE) => EE.getUint32(mE + 268, !0),
        entitiesVersion: (EE, mE) => EE.getUint32(mE + 272, !0),
        entRenderPtr: (EE, mE) => EE.getUint32(mE + 276, !0),
        entCapacity: (EE, mE) => EE.getUint32(mE + 280, !0),
        frameMs: (EE, mE) => EE.getFloat32(mE + 284, !0),
        fps: (EE, mE) => EE.getFloat32(mE + 288, !0),
        entVisPtr: (EE, mE) => EE.getUint32(mE + 292, !0),
        momentumFrac: (EE, mE) => EE.getFloat32(mE + 296, !0),
        chunkSlotsPtr: (EE, mE) => EE.getUint32(mE + 300, !0),
        chunkSlotsLen: (EE, mE) => EE.getUint32(mE + 304, !0),
        walkThroughPtr: (EE, mE) => EE.getUint32(mE + 308, !0),
        walkThroughLen: (EE, mE) => EE.getUint32(mE + 312, !0),
        audioViewPtr: (EE, mE) => EE.getUint32(mE + 316, !0),
        inventoryViewPtr: (EE, mE) => EE.getUint32(mE + 320, !0),
        eventOverflowGen: (EE, mE) => EE.getUint32(mE + 324, !0),
        eventOverflowMask: (EE, mE) => EE.getUint32(mE + 328, !0),
        promptEntity: (EE, mE) => EE.getInt32(mE + 332, !0),
        replayViewPtr: (EE, mE) => EE.getUint32(mE + 336, !0),
        slotIcon: (EE, mE) => EE.getUint32(mE + 340, !0),
        localDeaths: (EE, mE) => EE.getUint32(mE + 344, !0),
        cameraFar: (EE, mE) => EE.getFloat32(mE + 348, !0),
        gliderBoostFuel: (EE, mE) => EE.getUint32(mE + 352, !0),
        interactLabel: (EE, mE) => EE.getUint16(mE + 356, !0),
        interactIcon: (EE, mE) => EE.getUint16(mE + 358, !0)
      },
      Gm = {
        BYTES: 16,
        voxelsPtr: (EE, mE) => EE.getUint32(mE + 0, !0),
        version: (EE, mE) => EE.getUint32(mE + 4, !0),
        generation: (EE, mE) => EE.getUint32(mE + 8, !0),
        held: (EE, mE) => EE.getUint32(mE + 12, !0)
      },
      nm = {
        BYTES: 64,
        listener: (EE, mE, XE) => EE.getFloat64(mE + 0 + 8 * XE, !0),
        forward: (EE, mE, XE) => EE.getFloat32(mE + 24 + 4 * XE, !0),
        up: (EE, mE, XE) => EE.getFloat32(mE + 36 + 4 * XE, !0),
        dropped: (EE, mE) => EE.getUint32(mE + 48, !0),
        unfollowed: (EE, mE) => EE.getUint32(mE + 52, !0),
        underwater: (EE, mE) => EE.getUint32(mE + 56, !0),
        waterNear: (EE, mE) => EE.getUint32(mE + 60, !0)
      },
      Vm = {
        BYTES: 8,
        item: (EE, mE) => EE.getUint16(mE + 0, !0),
        amount: (EE, mE) => EE.getUint16(mE + 2, !0),
        attrVersion: (EE, mE) => EE.getUint32(mE + 4, !0)
      },
      Ym = {
        BYTES: 76,
        version: (EE, mE) => EE.getUint32(mE + 0, !0),
        state: (EE, mE) => EE.getUint8(mE + 4),
        cameraMode: (EE, mE) => EE.getUint8(mE + 5),
        KI: (EE, mE) => EE.getUint32(mE + 8, !0),
        totalTicks: (EE, mE) => EE.getUint32(mE + 12, !0),
        speed: (EE, mE) => EE.getFloat32(mE + 16, !0),
        markIn: (EE, mE) => EE.getUint32(mE + 20, !0),
        markOut: (EE, mE) => EE.getUint32(mE + 24, !0),
        editVersion: (EE, mE) => EE.getUint32(mE + 28, !0),
        drops: (EE, mE, XE) => EE.getUint32(mE + 32 + 4 * XE, !0)
      },
      km = {
        BYTES: 6,
        flags: (EE, mE) => EE.getUint8(mE + 0),
        harvestType: (EE, mE) => EE.getUint8(mE + 1),
        harvestLevel: (EE, mE) => EE.getUint8(mE + 2),
        attachedTop: (EE, mE) => EE.getUint16(mE + 4, !0)
      },
      rm = {
        BYTES: 3,
        flags: (EE, mE) => EE.getUint8(mE + 0),
        harvests: (EE, mE) => EE.getUint8(mE + 1),
        level: (EE, mE) => EE.getUint8(mE + 2)
      },
      Zm = {
        BYTES: 12,
        item: (EE, mE) => EE.getUint32(mE + 0, !0),
        amount: (EE, mE) => EE.getFloat64(mE + 4, !0)
      },
      dm = {
        BYTES: 16,
        recipes: (EE, mE) => EE.getUint32(mE + 0, !0),
        ingredients: (EE, mE) => EE.getUint32(mE + 4, !0),
        craftAllTimes: (EE, mE) => EE.getUint32(mE + 8, !0),
        flags: (EE, mE) => EE.getUint32(mE + 12, !0)
      },
      am = {
        BYTES: 10,
        item: (EE, mE) => EE.getUint16(mE + 0, !0),
        recipe: (EE, mE) => EE.getUint16(mE + 2, !0),
        produces: (EE, mE) => EE.getUint16(mE + 4, !0),
        requires: (EE, mE) => EE.getUint16(mE + 6, !0),
        flags: (EE, mE) => EE.getUint8(mE + 8)
      },
      tm = {
        BYTES: 4,
        amount: (EE, mE) => EE.getUint16(mE + 0, !0),
        items: (EE, mE) => EE.getUint16(mE + 2, !0)
      },
      EX = {
        BYTES: 8,
        amount: (EE, mE) => EE.getUint32(mE + 0, !0),
        item: (EE, mE) => EE.getUint16(mE + 4, !0),
        from: (EE, mE) => EE.getUint16(mE + 6, !0)
      },
      mX = {
        BYTES: 16,
        serverId: (EE, mE) => EE.getInt32(mE + 0, !0),
        len: (EE, mE) => EE.getUint32(mE + 4, !0),
        kind: (EE, mE) => EE.getUint16(mE + 8, !0),
        variation: (EE, mE) => EE.getUint16(mE + 10, !0),
        pose: (EE, mE) => EE.getUint8(mE + 12),
        meta: (EE, mE) => EE.getUint8(mE + 13),
        mesh: (EE, mE) => EE.getUint8(mE + 14),
        flags: (EE, mE) => EE.getUint8(mE + 15)
      },
      XX = {
        BYTES: 104,
        terrainOpaque: (EE, mE) => EE.getUint32(mE + 0, !0),
        terrainTransparent: (EE, mE) => EE.getUint32(mE + 4, !0),
        terrainPack: (EE, mE) => EE.getUint32(mE + 8, !0),
        earthSky: (EE, mE) => EE.getUint32(mE + 12, !0),
        skyMeshes: (EE, mE) => EE.getUint32(mE + 16, !0),
        regular: (EE, mE) => EE.getUint32(mE + 20, !0),
        thin: (EE, mE) => EE.getUint32(mE + 24, !0),
        line: (EE, mE) => EE.getUint32(mE + 28, !0),
        text: (EE, mE) => EE.getUint32(mE + 32, !0),
        particles: (EE, mE) => EE.getUint32(mE + 36, !0),
        terrainParts: (EE, mE) => EE.getUint32(mE + 40, !0),
        terrainCompiling: (EE, mE) => EE.getUint32(mE + 44, !0),
        ringCopiesMax: (EE, mE) => EE.getUint32(mE + 48, !0),
        ringBusyWrites: (EE, mE) => EE.getUint32(mE + 52, !0),
        glCalls: (EE, mE) => EE.getUint32(mE + 56, !0),
        glDraws: (EE, mE) => EE.getUint32(mE + 60, !0),
        glBufferBinds: (EE, mE) => EE.getUint32(mE + 64, !0),
        glRangeBinds: (EE, mE) => EE.getUint32(mE + 68, !0),
        glAttributes: (EE, mE) => EE.getUint32(mE + 72, !0),
        glUniforms: (EE, mE) => EE.getUint32(mE + 76, !0),
        glBufferWrites: (EE, mE) => EE.getUint32(mE + 80, !0),
        glBufferBytes: (EE, mE) => EE.getUint32(mE + 84, !0),
        glTextureUploads: (EE, mE) => EE.getUint32(mE + 88, !0),
        glTextureBytes: (EE, mE) => EE.getUint32(mE + 92, !0),
        glPrograms: (EE, mE) => EE.getUint32(mE + 96, !0),
        glTextureBinds: (EE, mE) => EE.getUint32(mE + 100, !0)
      },
      uX = {
        BYTES: 16,
        fov: (EE, mE) => EE.getFloat32(mE + 0, !0),
        baseFov: (EE, mE) => EE.getFloat32(mE + 4, !0),
        aspect: (EE, mE) => EE.getFloat32(mE + 8, !0),
        bodyHeading: (EE, mE) => EE.getFloat32(mE + 12, !0)
      },
      OX = {
        BYTES: 32,
        eye: (EE, mE, XE) => EE.getFloat64(mE + 0 + 8 * XE, !0),
        heading: (EE, mE) => EE.getFloat32(mE + 24, !0),
        pitch: (EE, mE) => EE.getFloat32(mE + 28, !0)
      },
      pX = {
        BYTES: 56,
        feet: (EE, mE, XE) => EE.getFloat64(mE + 0 + 8 * XE, !0),
        eyeHeight: (EE, mE) => EE.getFloat32(mE + 24, !0),
        heading: (EE, mE) => EE.getFloat32(mE + 28, !0),
        headingIsDrawn: (EE, mE) => EE.getUint32(mE + 32, !0),
        pitch: (EE, mE) => EE.getFloat32(mE + 36, !0),
        lookHeading: (EE, mE) => EE.getFloat32(mE + 40, !0),
        armourWorn: (EE, mE) => EE.getUint32(mE + 44, !0),
        opacity: (EE, mE) => EE.getFloat32(mE + 48, !0)
      },
      lX = 32,
      UX = 63,
      DX = {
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

    function qX(EE, mE, XE, uE, OE) {
      var pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE, zE, QE, SE, iE;
      switch (EE) {
        case 32:
          return 4 === uE && (null === (pE = OE.tickEnd) || void 0 === pE || pE.call(OE, Pm.KI(mE, XE)), !0);
        case 33:
          return 12 === uE && (null === (lE = OE.entitySpawned) || void 0 === lE || lE.call(OE, om.serverId(mE, XE), om.index(mE, XE), om.kind(mE, XE)), !0);
        case 34:
          return 12 === uE && (null === (UE = OE.entityDespawned) || void 0 === UE || UE.call(OE, om.serverId(mE, XE), om.index(mE, XE), om.kind(mE, XE)), !0);
        case 39:
          return !(uE < 20) && (null === (DE = OE.changeBlockFail) || void 0 === DE || DE.call(OE, Jm.pos(mE, XE, 0), Jm.pos(mE, XE, 1), Jm.pos(mE, XE, 2), Jm.actual(mE, XE), Jm.dataLen(mE, XE), XE + 20, uE - 20), !0);
        case 46:
          return 0 === uE && (null === (qE = OE.changeBlockFailEnd) || void 0 === qE || qE.call(OE), !0);
        case 48:
          return 20 === uE && (null === (CE = OE.inventoryEvent) || void 0 === CE || CE.call(OE, Tm.what(mE, XE), Tm.value(mE, XE), Tm.pos(mE, XE, 0), Tm.pos(mE, XE, 1), Tm.pos(mE, XE, 2), Tm.block(mE, XE)), !0);
        case 49:
          return 4 === uE && (null === (IE = OE.heldItemChanged) || void 0 === IE || IE.call(OE, ym.item(mE, XE), ym.slot(mE, XE)), !0);
        case 50:
          return 16 === uE && (null === (cE = OE.shotDamage) || void 0 === cE || cE.call(OE, bm.target(mE, XE), bm.damage(mE, XE), bm.distance(mE, XE), bm.crit(mE, XE)), !0);
        case 51:
          return !(uE < 4) && (null === (LE = OE.enchantOffer) || void 0 === LE || LE.call(OE, Hm.slot(mE, XE), XE + 4, uE - 4), !0);
        case 52:
          return !(uE < 20) && (null === (ME = OE.uiEvent) || void 0 === ME || ME.call(OE, hm.what(mE, XE), hm.value(mE, XE), hm.pos(mE, XE, 0), hm.pos(mE, XE, 1), hm.pos(mE, XE, 2), hm.block(mE, XE), XE + 20, uE - 20), !0);
        case 53:
          return 12 === uE && (null === (eE = OE.entityInfoChanged) || void 0 === eE || eE.call(OE, jm.serverId(mE, XE), jm.index(mE, XE), jm.what(mE, XE)), !0);
        case 55:
          return 24 === uE && (null === (AE = OE.chunkSlot) || void 0 === AE || AE.call(OE, zm.cx(mE, XE), zm.cy(mE, XE), zm.cz(mE, XE), zm.slot(mE, XE), zm.generation(mE, XE), zm.flags(mE, XE)), !0);
        case 40:
          return 44 === uE && (null === (PE = OE.playSound) || void 0 === PE || PE.call(OE, Qm.pos(mE, XE, 0), Qm.pos(mE, XE, 1), Qm.pos(mE, XE, 2), Qm.sound(mE, XE), Qm.flags(mE, XE), Qm.handle(mE, XE), Qm.volume(mE, XE), Qm.rate(mE, XE), Qm.refDist(mE, XE)), !0);
        case 41:
          return 28 === uE && (null === (oE = OE.soundPos) || void 0 === oE || oE.call(OE, Sm.pos(mE, XE, 0), Sm.pos(mE, XE, 1), Sm.pos(mE, XE, 2), Sm.handle(mE, XE)), !0);
        case 42:
          return 16 === uE && (null === (JE = OE.soundSet) || void 0 === JE || JE.call(OE, im.handle(mE, XE), im.volume(mE, XE), im.rate(mE, XE), im.refDist(mE, XE)), !0);
        case 43:
          return 12 === uE && (null === (TE = OE.soundFade) || void 0 === TE || TE.call(OE, sm.handle(mE, XE), sm.to(mE, XE), sm.ms(mE, XE), sm.flags(mE, XE)), !0);
        case 44:
          return 4 === uE && (null === (yE = OE.soundStop) || void 0 === yE || yE.call(OE, Rm.handle(mE, XE)), !0);
        case 45:
          return 0 === uE && (null === (bE = OE.soundReset) || void 0 === bE || bE.call(OE), !0);
        case 56:
          return 8 === uE && (null === (HE = OE.replayFailed) || void 0 === HE || HE.call(OE, Bm.reason(mE, XE), Bm.code(mE, XE), Bm.version(mE, XE)), !0);
        case 57:
          return !(uE < 4) && (null === (hE = OE.replayOption) || void 0 === hE || hE.call(OE, fm.key(mE, XE), fm.tag(mE, XE), XE + 4, uE - 4), !0);
        case 58:
          return 16 === uE && (null === (jE = OE.replayFilePart) || void 0 === jE || jE.call(OE, Km.save(mE, XE), Km.index(mE, XE), Km.ptr(mE, XE), Km.len(mE, XE)), !0);
        case 59:
          return 16 === uE && (null === (zE = OE.replayFileReady) || void 0 === zE || zE.call(OE, gm.save(mE, XE), gm.kind(mE, XE), gm.parts(mE, XE), gm.bytes(mE, XE)), !0);
        case 60:
          return !(uE < 4) && (null === (QE = OE.replayOpened) || void 0 === QE || QE.call(OE, Wm.totalTicks(mE, XE), XE + 4, uE - 4), !0);
        case 61:
          return !(uE < 24) && (null === (SE = OE.replayUiEvent) || void 0 === SE || SE.call(OE, xm.what(mE, XE), xm.int(mE, XE), xm.x(mE, XE), xm.y(mE, XE), XE + 24, uE - 24), !0);
        case 62:
          return 8 === uE && (null === (iE = OE.recorderEvent) || void 0 === iE || iE.call(OE, Nm.what(mE, XE), Nm.kind(mE, XE), Nm.save(mE, XE)), !0);
        default:
          return !1
      }
    }
    const CX = {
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
    let IX = new Uint8Array(0);

    function cX(EE) {
      return IX.buffer !== EE.buffer && (IX = new Uint8Array(EE.buffer)), IX
    }

    function LX(EE, mE, XE) {
      const uE = EE.zI(66, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint8(uE + 0, XE), !0
    }

    function MX(EE, mE, XE) {
      const uE = EE.zI(67, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function eX(EE, mE, XE) {
      const uE = EE.zI(68, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint8(uE + 0, XE), !0
    }

    function AX(EE, mE, XE, uE) {
      const OE = EE.zI(69, mE, 4 + uE.length);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
    }

    function PX(EE, mE, XE, uE, OE) {
      const pE = EE.zI(128, mE, 4 + OE.length);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setUint8(pE + 0, XE), lE.setUint16(pE + 2, uE, !0), cX(lE).set(OE, lE.byteOffset + pE + 4), !0
    }

    function oX(EE, mE, XE) {
      const uE = EE.zI(131, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setInt32(uE + 0, XE, !0), !0
    }

    function JX(EE, mE, XE) {
      const uE = EE.zI(132, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function TX(EE, mE, XE) {
      const uE = EE.zI(133, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function yX(EE, mE, XE) {
      const uE = EE.zI(144, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint8(uE + 0, XE), !0
    }

    function bX(EE, mE, XE, uE, OE) {
      const pE = EE.zI(145, mE, 12);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setInt32(pE + 0, XE, !0), lE.setInt32(pE + 4, uE, !0), lE.setInt32(pE + 8, OE, !0), !0
    }

    function HX(EE, mE, XE, uE) {
      const OE = EE.zI(256, mE, 4 + uE.length);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setUint16(OE + 0, XE, !0), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
    }

    function hX(EE, mE, XE) {
      const uE = EE.zI(258, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint8(uE + 0, XE), !0
    }

    function jX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
      const qE = EE.zI(320, mE, 48 + DE.length);
      if (qE < 0) return !1;
      const CE = EE.view;
      CE.setUint32(qE + 0, XE, !0), CE.setUint16(qE + 4, uE, !0), CE.setUint16(qE + 6, OE, !0), CE.setUint32(qE + 8, pE, !0);
      for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 12 + 8 * IE, lE[IE], !0);
      for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 36 + 4 * IE, UE[IE], !0);
      return cX(CE).set(DE, CE.byteOffset + qE + 48), !0
    }

    function zX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
      const qE = EE.zI(321, mE, 48 + DE.length);
      if (qE < 0) return !1;
      const CE = EE.view;
      CE.setUint32(qE + 0, XE, !0), CE.setInt32(qE + 4, uE, !0), CE.setUint16(qE + 8, OE, !0), CE.setUint16(qE + 10, pE, !0);
      for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 12 + 8 * IE, lE[IE], !0);
      for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 36 + 4 * IE, UE[IE], !0);
      return cX(CE).set(DE, CE.byteOffset + qE + 48), !0
    }

    function QX(EE, mE, XE, uE, OE, pE, lE) {
      const UE = EE.zI(322, mE, 44 + lE.length);
      if (UE < 0) return !1;
      const DE = EE.view;
      DE.setUint32(UE + 0, XE, !0), DE.setUint32(UE + 4, uE, !0);
      for (let qE = 0; qE < 3; qE++) DE.setFloat64(UE + 8 + 8 * qE, OE[qE], !0);
      for (let qE = 0; qE < 3; qE++) DE.setFloat32(UE + 32 + 4 * qE, pE[qE], !0);
      return cX(DE).set(lE, DE.byteOffset + UE + 44), !0
    }

    function SX(EE, mE, XE) {
      const uE = EE.zI(323, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function iX(EE, mE, XE, uE, OE, pE) {
      const lE = EE.zI(324, mE, 32 + pE.length);
      if (lE < 0) return !1;
      const UE = EE.view;
      UE.setUint32(lE + 0, XE, !0), UE.setUint32(lE + 4, uE, !0);
      for (let DE = 0; DE < 3; DE++) UE.setFloat64(lE + 8 + 8 * DE, OE[DE], !0);
      return cX(UE).set(pE, UE.byteOffset + lE + 32), !0
    }

    function sX(EE, mE) {
      return !(EE.zI(325, mE, 0) < 0)
    }

    function RX(EE, mE, XE, uE, OE, pE) {
      const lE = EE.zI(384, mE, 16);
      if (lE < 0) return !1;
      const UE = EE.view;
      return UE.setUint32(lE + 0, XE, !0), UE.setUint32(lE + 4, uE, !0), UE.setFloat32(lE + 8, OE, !0), UE.setFloat32(lE + 12, pE, !0), !0
    }

    function BX(EE, mE, XE, uE, OE, pE, lE) {
      const UE = EE.zI(385, mE, 36 + lE.length);
      if (UE < 0) return !1;
      const DE = EE.view;
      DE.setUint32(UE + 0, XE, !0), DE.setUint32(UE + 4, uE, !0);
      for (let qE = 0; qE < 3; qE++) DE.setFloat64(UE + 8 + 8 * qE, OE[qE], !0);
      return DE.setUint32(UE + 32, pE, !0), cX(DE).set(lE, DE.byteOffset + UE + 36), !0
    }

    function fX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
      const qE = EE.zI(386, mE, 56 + DE.length);
      if (qE < 0) return !1;
      const CE = EE.view;
      CE.setUint32(qE + 0, XE, !0), CE.setUint8(qE + 4, uE);
      for (let IE = 0; IE < 4; IE++) CE.setFloat32(qE + 8 + 4 * IE, OE[IE], !0);
      for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 24 + 8 * IE, pE[IE], !0);
      return CE.setUint32(qE + 48, lE, !0), CE.setUint32(qE + 52, UE, !0), cX(CE).set(DE, CE.byteOffset + qE + 56), !0
    }

    function KX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
      const qE = EE.zI(387, mE, 56);
      if (qE < 0) return !1;
      const CE = EE.view;
      CE.setUint32(qE + 0, XE, !0), CE.setUint16(qE + 4, uE, !0), CE.setUint8(qE + 6, OE);
      for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 8 + 8 * IE, pE[IE], !0);
      for (let IE = 0; IE < 2; IE++) CE.setFloat32(qE + 32 + 4 * IE, lE[IE], !0);
      CE.setFloat32(qE + 40, UE, !0);
      for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 44 + 4 * IE, DE[IE], !0);
      return !0
    }

    function gX(EE, mE, XE) {
      const uE = EE.zI(388, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function WX(EE, mE, XE, uE) {
      const OE = EE.zI(389, mE, 8);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setInt32(OE + 0, XE, !0), pE.setFloat32(OE + 4, uE, !0), !0
    }

    function xX(EE, mE, XE, uE) {
      const OE = EE.zI(390, mE, 8);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setInt32(OE + 0, XE, !0), pE.setFloat32(OE + 4, uE, !0), !0
    }

    function NX(EE, mE, XE, uE, OE, pE) {
      const lE = EE.zI(391, mE, 12);
      if (lE < 0) return !1;
      const UE = EE.view;
      return UE.setFloat32(lE + 0, XE, !0), UE.setFloat32(lE + 4, uE, !0), UE.setUint8(lE + 8, OE), UE.setUint8(lE + 9, pE), !0
    }

    function FX(EE, mE, XE) {
      const uE = EE.zI(392, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function wX(EE, mE, XE, uE, OE) {
      const pE = EE.zI(393, mE, 12);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setUint32(pE + 0, XE, !0), lE.setUint16(pE + 4, uE, !0), lE.setFloat32(pE + 8, OE, !0), !0
    }

    function GX(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE) {
      const LE = EE.zI(394, mE, 60 + cE.length);
      if (LE < 0) return !1;
      const ME = EE.view;
      ME.setUint32(LE + 0, XE, !0), ME.setUint16(LE + 4, uE, !0), ME.setUint8(LE + 6, OE), ME.setUint8(LE + 7, pE);
      for (let eE = 0; eE < 3; eE++) ME.setFloat64(LE + 8 + 8 * eE, lE[eE], !0);
      ME.setFloat32(LE + 32, UE, !0), ME.setInt32(LE + 36, DE, !0);
      for (let eE = 0; eE < 3; eE++) ME.setFloat32(LE + 40 + 4 * eE, qE[eE], !0);
      return ME.setFloat32(LE + 52, CE, !0), ME.setFloat32(LE + 56, IE, !0), cX(ME).set(cE, ME.byteOffset + LE + 60), !0
    }

    function vX(EE, mE, XE) {
      const uE = EE.zI(398, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setUint32(uE + 0, XE, !0), !0
    }

    function nX(EE, mE, XE, uE, OE) {
      const pE = EE.zI(399, mE, 12);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setUint32(pE + 0, XE, !0), lE.setUint32(pE + 4, uE, !0), lE.setFloat32(pE + 8, OE, !0), !0
    }

    function VX(EE, mE, XE) {
      const uE = EE.zI(400, mE, 128);
      if (uE < 0) return !1;
      const OE = EE.view;
      for (let pE = 0; pE < 32; pE++) OE.setFloat32(uE + 0 + 4 * pE, XE[pE], !0);
      return !0
    }

    function YX(EE, mE, XE) {
      const uE = EE.zI(448, mE, 4);
      if (uE < 0) return !1;
      return EE.view.setFloat32(uE + 0, XE, !0), !0
    }

    function kX(EE, mE, XE, uE) {
      const OE = EE.zI(450, mE, 12);
      if (OE < 0) return !1;
      const pE = EE.view;
      for (let lE = 0; lE < 2; lE++) pE.setFloat32(OE + 0 + 4 * lE, XE[lE], !0);
      return pE.setUint8(OE + 8, uE), !0
    }

    function rX(EE, mE, XE, uE) {
      const OE = EE.zI(452, mE, 8);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setFloat32(OE + 0, XE, !0), pE.setUint8(OE + 4, uE), !0
    }

    function ZX(EE, mE, XE, uE, OE) {
      const pE = EE.zI(454, mE, 4);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setUint8(pE + 0, XE), lE.setUint8(pE + 1, uE), lE.setUint8(pE + 2, OE), !0
    }

    function dX(EE, mE, XE, uE) {
      const OE = EE.zI(455, mE, 40);
      if (OE < 0) return !1;
      const pE = EE.view;
      for (let lE = 0; lE < 9; lE++) pE.setInt32(OE + 0 + 4 * lE, XE[lE], !0);
      return pE.setUint32(OE + 36, uE, !0), !0
    }

    function aX(EE, mE, XE, uE) {
      const OE = EE.zI(456, mE, 8);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setFloat32(OE + 0, XE, !0), pE.setUint8(OE + 4, uE), !0
    }

    function tX(EE, mE, XE, uE, OE) {
      const pE = EE.zI(457, mE, 16);
      if (pE < 0) return !1;
      const lE = EE.view;
      for (let UE = 0; UE < 3; UE++) lE.setInt32(pE + 0 + 4 * UE, XE[UE], !0);
      for (let UE = 0; UE < 3; UE++) lE.setInt8(pE + 12 + 1 * UE, uE[UE]);
      return lE.setUint8(pE + 15, OE), !0
    }

    function Eu(EE, mE, XE, uE) {
      const OE = EE.zI(458, mE, 16);
      if (OE < 0) return !1;
      const pE = EE.view;
      for (let lE = 0; lE < 3; lE++) pE.setFloat32(OE + 0 + 4 * lE, XE[lE], !0);
      return pE.setFloat32(OE + 12, uE, !0), !0
    }

    function mu(EE, mE, XE, uE, OE) {
      const pE = EE.zI(459, mE, 12);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setInt32(pE + 0, XE, !0), lE.setUint32(pE + 4, uE, !0), lE.setUint8(pE + 8, OE), !0
    }

    function Xu(EE, mE, XE, uE) {
      const OE = EE.zI(530, mE, 4 + uE.length);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
    }

    function uu(EE, mE, XE, uE, OE, pE) {
      const lE = EE.zI(531, mE, 12 + pE.length);
      if (lE < 0) return !1;
      const UE = EE.view;
      return UE.setFloat32(lE + 0, XE, !0), UE.setFloat32(lE + 4, uE, !0), UE.setUint32(lE + 8, OE, !0), cX(UE).set(pE, UE.byteOffset + lE + 12), !0
    }

    function Ou(EE, mE, XE, uE, OE, pE) {
      const lE = EE.zI(532, mE, 12 + pE.length);
      if (lE < 0) return !1;
      const UE = EE.view;
      return UE.setInt32(lE + 0, XE, !0), UE.setInt32(lE + 4, uE, !0), UE.setUint32(lE + 8, OE, !0), cX(UE).set(pE, UE.byteOffset + lE + 12), !0
    }

    function pu(EE, mE, XE, uE, OE) {
      const pE = EE.zI(533, mE, 8 + OE.length);
      if (pE < 0) return !1;
      const lE = EE.view;
      return lE.setInt32(pE + 0, XE, !0), lE.setInt32(pE + 4, uE, !0), cX(lE).set(OE, lE.byteOffset + pE + 8), !0
    }

    function lu(EE, mE) {
      return !(EE.zI(576, mE, 0) < 0)
    }

    function Uu(EE, mE, XE, uE, OE, pE) {
      const lE = EE.zI(577, mE, 36 + pE.length);
      if (lE < 0) return !1;
      const UE = EE.view;
      UE.setUint8(lE + 0, XE);
      for (let DE = 0; DE < 16; DE++) UE.setUint8(lE + 4 + 1 * DE, uE[DE]);
      for (let DE = 0; DE < 16; DE++) UE.setUint8(lE + 20 + 1 * DE, OE[DE]);
      return cX(UE).set(pE, UE.byteOffset + lE + 36), !0
    }

    function Du(EE, mE, XE, uE) {
      const OE = EE.zI(578, mE, 4 + uE.length);
      if (OE < 0) return !1;
      const pE = EE.view;
      return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
    }

    function qu(EE, mE, XE, uE, OE, pE, lE, UE) {
      const DE = EE.zI(579, mE, 36);
      if (DE < 0) return !1;
      const qE = EE.view;
      return qE.setFloat64(DE + 0, XE, !0), qE.setFloat64(DE + 8, uE, !0), qE.setFloat64(DE + 16, OE, !0), qE.setFloat64(DE + 24, pE, !0), qE.setUint16(DE + 32, lE, !0), qE.setUint8(DE + 34, UE), !0
    }
    class Cu {
      constructor(EE, mE) {
        this.core = EE, this.afterCall = mE
      }
      canModify(EE, mE, XE) {
        const uE = this.core.v_(EE, mE, XE);
        return this.afterCall(), uE
      }
      terrainBlocked(EE, mE, XE, uE, OE) {
        const pE = this.core.mmE(EE, mE, XE, uE, OE);
        return this.afterCall(), pE
      }
      cc(EE, mE, XE, uE) {
        const OE = this.core.KEE(EE, mE, XE, uE);
        return this.afterCall(), OE
      }
      blockData(EE, mE, XE) {
        const uE = this.core.f_(EE, mE, XE);
        return this.afterCall(), uE
      }
      cameraSweep(EE, mE, XE, uE, OE, pE, lE) {
        const UE = this.core.F_(EE, mE, XE, uE, OE, pE, lE);
        return this.afterCall(), UE
      }
      hasServerTarget(EE) {
        const mE = this.core.EEE(EE);
        return this.afterCall(), mE
      }
      entityInteractable(EE) {
        const mE = this.core.H6(EE);
        return this.afterCall(), mE
      }
      entityCrouching(EE) {
        const mE = this.core.K4(EE);
        return this.afterCall(), mE
      }
      entityDrawn(EE) {
        const mE = this.core.W4(EE);
        return this.afterCall(), mE
      }
      predictServerPosition(EE, mE, XE, uE) {
        const OE = this.core.PEE(EE, mE, XE, uE);
        return this.afterCall(), OE
      }
      setOtherEntitySetting(EE, mE, XE) {
        const uE = this.core.FEE(EE, mE, XE);
        return this.afterCall(), uE
      }
      entityInfoBatch(EE) {
        const mE = this.core.I6(EE);
        return this.afterCall(), mE
      }
      entityName(EE) {
        const mE = this.core.w6(EE);
        return this.afterCall(), mE
      }
      hasEffect(EE, mE) {
        const XE = this.core.N7(EE, mE);
        return this.afterCall(), XE
      }
      scratchPtr() {
        const EE = this.core.sEE();
        return this.afterCall(), EE
      }
      invSwap(EE, mE) {
        const XE = this.core.UEE(EE, mE);
        return this.afterCall(), XE
      }
      invMove(EE, mE, XE) {
        const uE = this.core.OEE(EE, mE, XE);
        return this.afterCall(), uE
      }
      invQuickMove(EE, mE, XE, uE) {
        const OE = this.core.pEE(EE, mE, XE, uE);
        return this.afterCall(), OE
      }
      invRemove(EE, mE, XE) {
        const uE = this.core.lEE(EE, mE, XE);
        return this.afterCall(), uE
      }
      invEnchant(EE, mE, XE, uE, OE) {
        const pE = this.core.uEE(EE, mE, XE, uE, OE);
        return this.afterCall(), pE
      }
      craft(EE, mE, XE) {
        const uE = this.core.craft(EE, mE, XE);
        return this.afterCall(), uE
      }
      salvage(EE, mE, XE) {
        const uE = this.core.salvage(EE, mE, XE);
        return this.afterCall(), uE
      }
      selectSlot(EE) {
        const mE = this.core.REE(EE);
        return this.afterCall(), mE
      }
      closeChest() {
        const EE = this.core.n_();
        return this.afterCall(), EE
      }
      itemAttributesBatch(EE) {
        const mE = this.core.DEE(EE);
        return this.afterCall(), mE
      }
      itemNames() {
        const EE = this.core.uF();
        return this.afterCall(), EE
      }
      blockProps() {
        const EE = this.core.N_();
        return this.afterCall(), EE
      }
      itemProps() {
        const EE = this.core.qEE();
        return this.afterCall(), EE
      }
      salvageRecipe(EE) {
        const mE = this.core.iEE(EE);
        return this.afterCall(), mE
      }
      craftingView(EE, mE, XE) {
        const uE = this.core.B3(EE, mE, XE);
        return this.afterCall(), uE
      }
      directorView() {
        const EE = this.core.q4();
        return this.afterCall(), EE
      }
      directorDefaultPose() {
        const EE = this.core.K3();
        return this.afterCall(), EE
      }
      directorEntity(EE) {
        const mE = this.core.Y1(EE);
        return this.afterCall(), mE
      }
      directorPose(EE, mE, XE, uE, OE, pE) {
        const lE = this.core.H0(EE, mE, XE, uE, OE, pE);
        return this.afterCall(), lE
      }
      passTimings(EE) {
        const mE = this.core.LEE(EE);
        return this.afterCall(), mE
      }
      drawCensus() {
        const EE = this.core.f4();
        return this.afterCall(), EE
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);