export const id = 347;
export const ids = [347];
export const modules = {
  44727: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Fd,
      $c: () => km,
      $d: () => Bd,
      $e: () => jU,
      Ac: () => bH,
      B: () => EH,
      Bd: () => rm,
      Be: () => iU,
      Cb: () => UU,
      Cc: () => Xm,
      Cd: () => aH,
      Ce: () => nU,
      Cf: () => xd,
      Ec: () => FH,
      Ef: () => Dd,
      F: () => Vm,
      Fb: () => kH,
      Fe: () => SU,
      Ff: () => wU,
      Gd: () => GH,
      Hc: () => LH,
      Hf: () => QU,
      Ib: () => PH,
      Ie: () => CU,
      J: () => OH,
      Jb: () => xm,
      Jd: () => rH,
      Jf: () => IU,
      Ke: () => yU,
      L: () => bm,
      Lc: () => dH,
      Lf: () => YU,
      Md: () => HH,
      Mf: () => TU,
      Nb: () => Im,
      Nc: () => cm,
      O: () => AH,
      Oc: () => pm,
      Od: () => mH,
      Oe: () => gU,
      Of: () => eU,
      Qd: () => ym,
      R: () => tm,
      Rb: () => sH,
      Rc: () => dm,
      Rd: () => Mm,
      S: () => Zm,
      Sc: () => qm,
      Se: () => rU,
      Sf: () => pU,
      Tb: () => wm,
      Td: () => hm,
      U: () => jm,
      Ub: () => HU,
      Ue: () => Ld,
      V: () => yH,
      Vb: () => Cm,
      Vf: () => VU,
      W: () => am,
      Wc: () => BH,
      Xc: () => lm,
      Xd: () => LU,
      Xe: () => cU,
      Y: () => Em,
      Yb: () => im,
      Yf: () => lU,
      Zb: () => Ym,
      _c: () => Rm,
      _f: () => uU,
      ac: () => UH,
      ad: () => DU,
      bg: () => qU,
      db: () => mU,
      dd: () => BU,
      de: () => md,
      df: () => vU,
      e: () => Am,
      ec: () => lH,
      ef: () => ZU,
      f: () => Dm,
      fc: () => Om,
      fe: () => NU,
      fg: () => MU,
      gg: () => fU,
      hb: () => Gm,
      hd: () => Km,
      id: () => zm,
      ie: () => KU,
      if: () => tU,
      ig: () => sU,
      j: () => Qm,
      jc: () => nm,
      je: () => EU,
      kd: () => om,
      lb: () => YH,
      le: () => kU,
      lf: () => XU,
      lg: () => WU,
      mc: () => DH,
      md: () => um,
      mg: () => aU,
      n: () => Tm,
      nb: () => iH,
      nd: () => Jm,
      ng: () => RU,
      oc: () => Nm,
      oe: () => GU,
      pb: () => fm,
      pc: () => sm,
      pf: () => Hd,
      q: () => FU,
      qc: () => hH,
      rc: () => Lm,
      rd: () => RH,
      re: () => OU,
      rf: () => Pd,
      s: () => PU,
      sb: () => wH,
      sc: () => VH,
      sd: () => Pm,
      se: () => oU,
      t: () => Bm,
      tb: () => em,
      tc: () => gm,
      ub: () => xU,
      uc: () => Wm,
      vd: () => Fm,
      ve: () => JU,
      vf: () => dd,
      wb: () => AU,
      x: () => gH,
      xb: () => Sm,
      xe: () => zU,
      xf: () => Ad,
      yc: () => fH,
      yd: () => IH,
      yf: () => Ud,
      zb: () => dU,
      zc: () => xH,
      zd: () => WH
    });
    const dm = -2147483648,
      xm = 12,
      Am = 12,
      Dm = 4095,
      Bm = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      Pm = {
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
      Lm = {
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
      Fm = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      hm = {
        Alive: 16
      },
      bm = 32,
      am = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      km = {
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
      Rm = 4294967295,
      lm = 0,
      Im = 4294967295,
      Nm = 4,
      sm = 123,
      pm = -2147483648,
      Mm = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      Km = 51,
      Qm = 5,
      qm = 4294967295,
      cm = 4294967295,
      Xm = 128,
      tm = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      jm = 16,
      Zm = 255,
      Cm = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      nm = {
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
      om = {
        Hotbar: 256,
        Drop: 257
      },
      zm = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Jm = {
        Rate: 0,
        Gyro: 1
      },
      um = {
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
      Tm = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      em = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      Sm = {
        LookPointed: 1,
        Held: 2
      },
      rm = 3,
      gm = {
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
      ym = {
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
      Em = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      Vm = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      Wm = {
        Stackable: 1
      },
      Om = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      fm = {
        Detail: 1,
        RoomForOne: 2
      },
      Gm = {
        HaveIngredients: 1,
        Listed: 2
      },
      wm = {
        HasOpts: 1
      },
      Ym = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      im = {
        Up: 1,
        Down: 2
      },
      mH = {
        TwoD: 1,
        Loop: 2
      },
      HH = {
        StopAfter: 1
      },
      UH = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      dH = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      xH = 255,
      AH = 65535,
      DH = 255,
      BH = 65535,
      PH = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      LH = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      FH = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      hH = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      bH = 4294967295,
      aH = 4294967295,
      kH = 255,
      RH = {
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
      lH = {
        critical: 123
      },
      IH = 4294967295,
      NH = {
        BYTES: 4,
        Rb: (mm, Hm) => mm.getUint32(Hm + 0, !0)
      },
      sH = {
        BYTES: 12,
        serverId: (mm, Hm) => mm.getInt32(Hm + 0, !0),
        index: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        kind: (mm, Hm) => mm.getUint16(Hm + 8, !0)
      },
      pH = {
        BYTES: 20,
        pos: (mm, Hm, Um) => mm.getInt32(Hm + 0 + 4 * Um, !0),
        actual: (mm, Hm) => mm.getUint32(Hm + 12, !0),
        dataLen: (mm, Hm) => mm.getUint32(Hm + 16, !0)
      },
      MH = {
        BYTES: 20,
        what: (mm, Hm) => mm.getUint8(Hm + 0),
        value: (mm, Hm) => mm.getInt16(Hm + 2, !0),
        pos: (mm, Hm, Um) => mm.getInt32(Hm + 4 + 4 * Um, !0),
        block: (mm, Hm) => mm.getUint32(Hm + 16, !0)
      },
      KH = {
        BYTES: 4,
        item: (mm, Hm) => mm.getUint16(Hm + 0, !0),
        slot: (mm, Hm) => mm.getUint8(Hm + 2)
      },
      QH = {
        BYTES: 16,
        target: (mm, Hm) => mm.getInt32(Hm + 0, !0),
        damage: (mm, Hm) => mm.getFloat32(Hm + 4, !0),
        distance: (mm, Hm) => mm.getFloat32(Hm + 8, !0),
        crit: (mm, Hm) => mm.getUint8(Hm + 12)
      },
      qH = {
        BYTES: 4,
        slot: (mm, Hm) => mm.getUint16(Hm + 0, !0)
      },
      cH = {
        BYTES: 20,
        what: (mm, Hm) => mm.getUint8(Hm + 0),
        value: (mm, Hm) => mm.getInt16(Hm + 2, !0),
        pos: (mm, Hm, Um) => mm.getInt32(Hm + 4 + 4 * Um, !0),
        block: (mm, Hm) => mm.getUint32(Hm + 16, !0)
      },
      vH = {
        BYTES: 12,
        serverId: (mm, Hm) => mm.getInt32(Hm + 0, !0),
        index: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        what: (mm, Hm) => mm.getUint16(Hm + 8, !0)
      },
      XH = {
        BYTES: 24,
        cx: (mm, Hm) => mm.getInt32(Hm + 0, !0),
        cy: (mm, Hm) => mm.getInt32(Hm + 4, !0),
        cz: (mm, Hm) => mm.getInt32(Hm + 8, !0),
        slot: (mm, Hm) => mm.getUint32(Hm + 12, !0),
        generation: (mm, Hm) => mm.getUint32(Hm + 16, !0),
        flags: (mm, Hm) => mm.getUint32(Hm + 20, !0)
      },
      tH = {
        BYTES: 44,
        pos: (mm, Hm, Um) => mm.getFloat64(Hm + 0 + 8 * Um, !0),
        sound: (mm, Hm) => mm.getUint16(Hm + 24, !0),
        flags: (mm, Hm) => mm.getUint16(Hm + 26, !0),
        handle: (mm, Hm) => mm.getUint32(Hm + 28, !0),
        volume: (mm, Hm) => mm.getFloat32(Hm + 32, !0),
        rate: (mm, Hm) => mm.getFloat32(Hm + 36, !0),
        refDist: (mm, Hm) => mm.getFloat32(Hm + 40, !0)
      },
      jH = {
        BYTES: 28,
        pos: (mm, Hm, Um) => mm.getFloat64(Hm + 0 + 8 * Um, !0),
        handle: (mm, Hm) => mm.getUint32(Hm + 24, !0)
      },
      ZH = {
        BYTES: 16,
        handle: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        volume: (mm, Hm) => mm.getFloat32(Hm + 4, !0),
        rate: (mm, Hm) => mm.getFloat32(Hm + 8, !0),
        refDist: (mm, Hm) => mm.getFloat32(Hm + 12, !0)
      },
      CH = {
        BYTES: 12,
        handle: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        to: (mm, Hm) => mm.getFloat32(Hm + 4, !0),
        ms: (mm, Hm) => mm.getUint16(Hm + 8, !0),
        flags: (mm, Hm) => mm.getUint16(Hm + 10, !0)
      },
      nH = {
        BYTES: 4,
        handle: (mm, Hm) => mm.getUint32(Hm + 0, !0)
      },
      oH = {
        BYTES: 8,
        reason: (mm, Hm) => mm.getUint8(Hm + 0),
        code: (mm, Hm) => mm.getUint8(Hm + 1),
        version: (mm, Hm) => mm.getUint32(Hm + 4, !0)
      },
      zH = {
        BYTES: 4,
        key: (mm, Hm) => mm.getUint8(Hm + 0),
        tag: (mm, Hm) => mm.getUint8(Hm + 1)
      },
      JH = {
        BYTES: 16,
        save: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        index: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        ptr: (mm, Hm) => mm.getUint32(Hm + 8, !0),
        len: (mm, Hm) => mm.getUint32(Hm + 12, !0)
      },
      uH = {
        BYTES: 16,
        save: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        kind: (mm, Hm) => mm.getUint8(Hm + 4),
        parts: (mm, Hm) => mm.getUint32(Hm + 8, !0),
        bytes: (mm, Hm) => mm.getUint32(Hm + 12, !0)
      },
      TH = {
        BYTES: 4,
        totalTicks: (mm, Hm) => mm.getUint32(Hm + 0, !0)
      },
      eH = {
        BYTES: 24,
        what: (mm, Hm) => mm.getUint8(Hm + 0),
        int: (mm, Hm) => mm.getInt32(Hm + 4, !0),
        x: (mm, Hm) => mm.getFloat64(Hm + 8, !0),
        y: (mm, Hm) => mm.getFloat64(Hm + 16, !0)
      },
      SH = {
        BYTES: 8,
        what: (mm, Hm) => mm.getUint8(Hm + 0),
        kind: (mm, Hm) => mm.getUint8(Hm + 1),
        save: (mm, Hm) => mm.getUint32(Hm + 4, !0)
      },
      rH = {
        BYTES: 4,
        BB: (mm, Hm) => mm.getUint16(Hm + 0, !0)
      },
      gH = {
        BYTES: 360,
        eye: (mm, Hm, Um) => mm.getFloat64(Hm + 0 + 8 * Um, !0),
        localPos: (mm, Hm, Um) => mm.getFloat64(Hm + 24 + 8 * Um, !0),
        aHm: (mm, Hm, Um) => mm.getFloat64(Hm + 48 + 8 * Um, !0),
        viewProj: (mm, Hm, Um) => mm.getFloat32(Hm + 72 + 4 * Um, !0),
        origin: (mm, Hm, Um) => mm.getInt32(Hm + 136 + 4 * Um, !0),
        heading: (mm, Hm) => mm.getFloat32(Hm + 148, !0),
        pitch: (mm, Hm) => mm.getFloat32(Hm + 152, !0),
        tanHalfFovX: (mm, Hm) => mm.getFloat32(Hm + 156, !0),
        tanHalfFovY: (mm, Hm) => mm.getFloat32(Hm + 160, !0),
        viewportCss: (mm, Hm, Um) => mm.getFloat32(Hm + 164 + 4 * Um, !0),
        localVel: (mm, Hm, Um) => mm.getFloat32(Hm + 172 + 4 * Um, !0),
        actionDir: (mm, Hm, Um) => mm.getFloat32(Hm + 184 + 4 * Um, !0),
        localId: (mm, Hm) => mm.getInt32(Hm + 196, !0),
        playerFlags: (mm, Hm) => mm.getUint32(Hm + 200, !0),
        targetBlock: (mm, Hm, Um) => mm.getInt32(Hm + 204 + 4 * Um, !0),
        targetAdjacent: (mm, Hm, Um) => mm.getInt32(Hm + 216 + 4 * Um, !0),
        targetBlockId: (mm, Hm) => mm.getUint32(Hm + 228, !0),
        targetNormal: (mm, Hm, Um) => mm.getInt8(Hm + 232 + 1 * Um),
        targetFlags: (mm, Hm) => mm.getUint8(Hm + 235),
        pickedEntity: (mm, Hm) => mm.getInt32(Hm + 236, !0),
        breakingPos: (mm, Hm, Um) => mm.getInt32(Hm + 240 + 4 * Um, !0),
        breakingProgress: (mm, Hm) => mm.getFloat32(Hm + 252, !0),
        nZ: (mm, Hm) => mm.getUint16(Hm + 256, !0),
        selectedSlot: (mm, Hm) => mm.getUint8(Hm + 258),
        heldFlags: (mm, Hm) => mm.getUint8(Hm + 259),
        heldAttrVersion: (mm, Hm) => mm.getUint32(Hm + 260, !0),
        inventoryVersion: (mm, Hm) => mm.getUint32(Hm + 264, !0),
        effectsVersion: (mm, Hm) => mm.getUint32(Hm + 268, !0),
        entitiesVersion: (mm, Hm) => mm.getUint32(Hm + 272, !0),
        entRenderPtr: (mm, Hm) => mm.getUint32(Hm + 276, !0),
        entCapacity: (mm, Hm) => mm.getUint32(Hm + 280, !0),
        frameMs: (mm, Hm) => mm.getFloat32(Hm + 284, !0),
        fps: (mm, Hm) => mm.getFloat32(Hm + 288, !0),
        entVisPtr: (mm, Hm) => mm.getUint32(Hm + 292, !0),
        momentumFrac: (mm, Hm) => mm.getFloat32(Hm + 296, !0),
        chunkSlotsPtr: (mm, Hm) => mm.getUint32(Hm + 300, !0),
        chunkSlotsLen: (mm, Hm) => mm.getUint32(Hm + 304, !0),
        walkThroughPtr: (mm, Hm) => mm.getUint32(Hm + 308, !0),
        walkThroughLen: (mm, Hm) => mm.getUint32(Hm + 312, !0),
        audioViewPtr: (mm, Hm) => mm.getUint32(Hm + 316, !0),
        inventoryViewPtr: (mm, Hm) => mm.getUint32(Hm + 320, !0),
        eventOverflowGen: (mm, Hm) => mm.getUint32(Hm + 324, !0),
        eventOverflowMask: (mm, Hm) => mm.getUint32(Hm + 328, !0),
        promptEntity: (mm, Hm) => mm.getInt32(Hm + 332, !0),
        replayViewPtr: (mm, Hm) => mm.getUint32(Hm + 336, !0),
        slotIcon: (mm, Hm) => mm.getUint32(Hm + 340, !0),
        localDeaths: (mm, Hm) => mm.getUint32(Hm + 344, !0),
        cameraFar: (mm, Hm) => mm.getFloat32(Hm + 348, !0),
        gliderBoostFuel: (mm, Hm) => mm.getUint32(Hm + 352, !0),
        interactLabel: (mm, Hm) => mm.getUint16(Hm + 356, !0),
        interactIcon: (mm, Hm) => mm.getUint16(Hm + 358, !0)
      },
      yH = {
        BYTES: 16,
        voxelsPtr: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        version: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        generation: (mm, Hm) => mm.getUint32(Hm + 8, !0),
        held: (mm, Hm) => mm.getUint32(Hm + 12, !0)
      },
      EH = {
        BYTES: 64,
        listener: (mm, Hm, Um) => mm.getFloat64(Hm + 0 + 8 * Um, !0),
        forward: (mm, Hm, Um) => mm.getFloat32(Hm + 24 + 4 * Um, !0),
        up: (mm, Hm, Um) => mm.getFloat32(Hm + 36 + 4 * Um, !0),
        dropped: (mm, Hm) => mm.getUint32(Hm + 48, !0),
        unfollowed: (mm, Hm) => mm.getUint32(Hm + 52, !0),
        underwater: (mm, Hm) => mm.getUint32(Hm + 56, !0),
        waterNear: (mm, Hm) => mm.getUint32(Hm + 60, !0)
      },
      VH = {
        BYTES: 8,
        item: (mm, Hm) => mm.getUint16(Hm + 0, !0),
        amount: (mm, Hm) => mm.getUint16(Hm + 2, !0),
        attrVersion: (mm, Hm) => mm.getUint32(Hm + 4, !0)
      },
      WH = {
        BYTES: 76,
        version: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        state: (mm, Hm) => mm.getUint8(Hm + 4),
        cameraMode: (mm, Hm) => mm.getUint8(Hm + 5),
        Rb: (mm, Hm) => mm.getUint32(Hm + 8, !0),
        totalTicks: (mm, Hm) => mm.getUint32(Hm + 12, !0),
        speed: (mm, Hm) => mm.getFloat32(Hm + 16, !0),
        markIn: (mm, Hm) => mm.getUint32(Hm + 20, !0),
        markOut: (mm, Hm) => mm.getUint32(Hm + 24, !0),
        editVersion: (mm, Hm) => mm.getUint32(Hm + 28, !0),
        drops: (mm, Hm, Um) => mm.getUint32(Hm + 32 + 4 * Um, !0)
      },
      OH = {
        BYTES: 6,
        flags: (mm, Hm) => mm.getUint8(Hm + 0),
        harvestType: (mm, Hm) => mm.getUint8(Hm + 1),
        harvestLevel: (mm, Hm) => mm.getUint8(Hm + 2),
        attachedTop: (mm, Hm) => mm.getUint16(Hm + 4, !0)
      },
      fH = {
        BYTES: 3,
        flags: (mm, Hm) => mm.getUint8(Hm + 0),
        harvests: (mm, Hm) => mm.getUint8(Hm + 1),
        level: (mm, Hm) => mm.getUint8(Hm + 2)
      },
      GH = {
        BYTES: 12,
        item: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        amount: (mm, Hm) => mm.getFloat64(Hm + 4, !0)
      },
      wH = {
        BYTES: 16,
        recipes: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        ingredients: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        craftAllTimes: (mm, Hm) => mm.getUint32(Hm + 8, !0),
        flags: (mm, Hm) => mm.getUint32(Hm + 12, !0)
      },
      YH = {
        BYTES: 10,
        item: (mm, Hm) => mm.getUint16(Hm + 0, !0),
        recipe: (mm, Hm) => mm.getUint16(Hm + 2, !0),
        produces: (mm, Hm) => mm.getUint16(Hm + 4, !0),
        requires: (mm, Hm) => mm.getUint16(Hm + 6, !0),
        flags: (mm, Hm) => mm.getUint8(Hm + 8)
      },
      iH = {
        BYTES: 4,
        amount: (mm, Hm) => mm.getUint16(Hm + 0, !0),
        items: (mm, Hm) => mm.getUint16(Hm + 2, !0)
      },
      mU = {
        BYTES: 8,
        amount: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        item: (mm, Hm) => mm.getUint16(Hm + 4, !0),
        from: (mm, Hm) => mm.getUint16(Hm + 6, !0)
      },
      HU = {
        BYTES: 16,
        serverId: (mm, Hm) => mm.getInt32(Hm + 0, !0),
        len: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        kind: (mm, Hm) => mm.getUint16(Hm + 8, !0),
        variation: (mm, Hm) => mm.getUint16(Hm + 10, !0),
        pose: (mm, Hm) => mm.getUint8(Hm + 12),
        meta: (mm, Hm) => mm.getUint8(Hm + 13),
        mesh: (mm, Hm) => mm.getUint8(Hm + 14),
        flags: (mm, Hm) => mm.getUint8(Hm + 15)
      },
      UU = {
        BYTES: 104,
        terrainOpaque: (mm, Hm) => mm.getUint32(Hm + 0, !0),
        terrainTransparent: (mm, Hm) => mm.getUint32(Hm + 4, !0),
        terrainPack: (mm, Hm) => mm.getUint32(Hm + 8, !0),
        earthSky: (mm, Hm) => mm.getUint32(Hm + 12, !0),
        skyMeshes: (mm, Hm) => mm.getUint32(Hm + 16, !0),
        regular: (mm, Hm) => mm.getUint32(Hm + 20, !0),
        thin: (mm, Hm) => mm.getUint32(Hm + 24, !0),
        line: (mm, Hm) => mm.getUint32(Hm + 28, !0),
        text: (mm, Hm) => mm.getUint32(Hm + 32, !0),
        particles: (mm, Hm) => mm.getUint32(Hm + 36, !0),
        terrainParts: (mm, Hm) => mm.getUint32(Hm + 40, !0),
        terrainCompiling: (mm, Hm) => mm.getUint32(Hm + 44, !0),
        ringCopiesMax: (mm, Hm) => mm.getUint32(Hm + 48, !0),
        ringBusyWrites: (mm, Hm) => mm.getUint32(Hm + 52, !0),
        glCalls: (mm, Hm) => mm.getUint32(Hm + 56, !0),
        glDraws: (mm, Hm) => mm.getUint32(Hm + 60, !0),
        glBufferBinds: (mm, Hm) => mm.getUint32(Hm + 64, !0),
        glRangeBinds: (mm, Hm) => mm.getUint32(Hm + 68, !0),
        glAttributes: (mm, Hm) => mm.getUint32(Hm + 72, !0),
        glUniforms: (mm, Hm) => mm.getUint32(Hm + 76, !0),
        glBufferWrites: (mm, Hm) => mm.getUint32(Hm + 80, !0),
        glBufferBytes: (mm, Hm) => mm.getUint32(Hm + 84, !0),
        glTextureUploads: (mm, Hm) => mm.getUint32(Hm + 88, !0),
        glTextureBytes: (mm, Hm) => mm.getUint32(Hm + 92, !0),
        glPrograms: (mm, Hm) => mm.getUint32(Hm + 96, !0),
        glTextureBinds: (mm, Hm) => mm.getUint32(Hm + 100, !0)
      },
      dU = {
        BYTES: 16,
        fov: (mm, Hm) => mm.getFloat32(Hm + 0, !0),
        baseFov: (mm, Hm) => mm.getFloat32(Hm + 4, !0),
        aspect: (mm, Hm) => mm.getFloat32(Hm + 8, !0),
        bodyHeading: (mm, Hm) => mm.getFloat32(Hm + 12, !0)
      },
      xU = {
        BYTES: 32,
        eye: (mm, Hm, Um) => mm.getFloat64(Hm + 0 + 8 * Um, !0),
        heading: (mm, Hm) => mm.getFloat32(Hm + 24, !0),
        pitch: (mm, Hm) => mm.getFloat32(Hm + 28, !0)
      },
      AU = {
        BYTES: 56,
        feet: (mm, Hm, Um) => mm.getFloat64(Hm + 0 + 8 * Um, !0),
        eyeHeight: (mm, Hm) => mm.getFloat32(Hm + 24, !0),
        heading: (mm, Hm) => mm.getFloat32(Hm + 28, !0),
        headingIsDrawn: (mm, Hm) => mm.getUint32(Hm + 32, !0),
        pitch: (mm, Hm) => mm.getFloat32(Hm + 36, !0),
        lookHeading: (mm, Hm) => mm.getFloat32(Hm + 40, !0),
        armourWorn: (mm, Hm) => mm.getUint32(Hm + 44, !0),
        opacity: (mm, Hm) => mm.getFloat32(Hm + 48, !0)
      },
      DU = 32,
      BU = 63,
      PU = {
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

    function LU(mm, Hm, Um, dm, xm) {
      var Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm;
      switch (mm) {
        case 32:
          return 4 === dm && (null === (Am = xm.tickEnd) || void 0 === Am || Am.call(xm, NH.Rb(Hm, Um)), !0);
        case 33:
          return 12 === dm && (null === (Dm = xm.entitySpawned) || void 0 === Dm || Dm.call(xm, sH.serverId(Hm, Um), sH.index(Hm, Um), sH.kind(Hm, Um)), !0);
        case 34:
          return 12 === dm && (null === (Bm = xm.entityDespawned) || void 0 === Bm || Bm.call(xm, sH.serverId(Hm, Um), sH.index(Hm, Um), sH.kind(Hm, Um)), !0);
        case 39:
          return !(dm < 20) && (null === (Pm = xm.changeBlockFail) || void 0 === Pm || Pm.call(xm, pH.pos(Hm, Um, 0), pH.pos(Hm, Um, 1), pH.pos(Hm, Um, 2), pH.actual(Hm, Um), pH.dataLen(Hm, Um), Um + 20, dm - 20), !0);
        case 46:
          return 0 === dm && (null === (Lm = xm.changeBlockFailEnd) || void 0 === Lm || Lm.call(xm), !0);
        case 48:
          return 20 === dm && (null === (Fm = xm.inventoryEvent) || void 0 === Fm || Fm.call(xm, MH.what(Hm, Um), MH.value(Hm, Um), MH.pos(Hm, Um, 0), MH.pos(Hm, Um, 1), MH.pos(Hm, Um, 2), MH.block(Hm, Um)), !0);
        case 49:
          return 4 === dm && (null === (hm = xm.heldItemChanged) || void 0 === hm || hm.call(xm, KH.item(Hm, Um), KH.slot(Hm, Um)), !0);
        case 50:
          return 16 === dm && (null === (bm = xm.shotDamage) || void 0 === bm || bm.call(xm, QH.target(Hm, Um), QH.damage(Hm, Um), QH.distance(Hm, Um), QH.crit(Hm, Um)), !0);
        case 51:
          return !(dm < 4) && (null === (am = xm.enchantOffer) || void 0 === am || am.call(xm, qH.slot(Hm, Um), Um + 4, dm - 4), !0);
        case 52:
          return !(dm < 20) && (null === (km = xm.uiEvent) || void 0 === km || km.call(xm, cH.what(Hm, Um), cH.value(Hm, Um), cH.pos(Hm, Um, 0), cH.pos(Hm, Um, 1), cH.pos(Hm, Um, 2), cH.block(Hm, Um), Um + 20, dm - 20), !0);
        case 53:
          return 12 === dm && (null === (Rm = xm.entityInfoChanged) || void 0 === Rm || Rm.call(xm, vH.serverId(Hm, Um), vH.index(Hm, Um), vH.what(Hm, Um)), !0);
        case 55:
          return 24 === dm && (null === (lm = xm.chunkSlot) || void 0 === lm || lm.call(xm, XH.cx(Hm, Um), XH.cy(Hm, Um), XH.cz(Hm, Um), XH.slot(Hm, Um), XH.generation(Hm, Um), XH.flags(Hm, Um)), !0);
        case 40:
          return 44 === dm && (null === (Im = xm.playSound) || void 0 === Im || Im.call(xm, tH.pos(Hm, Um, 0), tH.pos(Hm, Um, 1), tH.pos(Hm, Um, 2), tH.sound(Hm, Um), tH.flags(Hm, Um), tH.handle(Hm, Um), tH.volume(Hm, Um), tH.rate(Hm, Um), tH.refDist(Hm, Um)), !0);
        case 41:
          return 28 === dm && (null === (Nm = xm.soundPos) || void 0 === Nm || Nm.call(xm, jH.pos(Hm, Um, 0), jH.pos(Hm, Um, 1), jH.pos(Hm, Um, 2), jH.handle(Hm, Um)), !0);
        case 42:
          return 16 === dm && (null === (sm = xm.soundSet) || void 0 === sm || sm.call(xm, ZH.handle(Hm, Um), ZH.volume(Hm, Um), ZH.rate(Hm, Um), ZH.refDist(Hm, Um)), !0);
        case 43:
          return 12 === dm && (null === (pm = xm.soundFade) || void 0 === pm || pm.call(xm, CH.handle(Hm, Um), CH.to(Hm, Um), CH.ms(Hm, Um), CH.flags(Hm, Um)), !0);
        case 44:
          return 4 === dm && (null === (Mm = xm.soundStop) || void 0 === Mm || Mm.call(xm, nH.handle(Hm, Um)), !0);
        case 45:
          return 0 === dm && (null === (Km = xm.soundReset) || void 0 === Km || Km.call(xm), !0);
        case 56:
          return 8 === dm && (null === (Qm = xm.replayFailed) || void 0 === Qm || Qm.call(xm, oH.reason(Hm, Um), oH.code(Hm, Um), oH.version(Hm, Um)), !0);
        case 57:
          return !(dm < 4) && (null === (qm = xm.replayOption) || void 0 === qm || qm.call(xm, zH.key(Hm, Um), zH.tag(Hm, Um), Um + 4, dm - 4), !0);
        case 58:
          return 16 === dm && (null === (cm = xm.replayFilePart) || void 0 === cm || cm.call(xm, JH.save(Hm, Um), JH.index(Hm, Um), JH.ptr(Hm, Um), JH.len(Hm, Um)), !0);
        case 59:
          return 16 === dm && (null === (Xm = xm.replayFileReady) || void 0 === Xm || Xm.call(xm, uH.save(Hm, Um), uH.kind(Hm, Um), uH.parts(Hm, Um), uH.bytes(Hm, Um)), !0);
        case 60:
          return !(dm < 4) && (null === (tm = xm.replayOpened) || void 0 === tm || tm.call(xm, TH.totalTicks(Hm, Um), Um + 4, dm - 4), !0);
        case 61:
          return !(dm < 24) && (null === (jm = xm.replayUiEvent) || void 0 === jm || jm.call(xm, eH.what(Hm, Um), eH.int(Hm, Um), eH.x(Hm, Um), eH.y(Hm, Um), Um + 24, dm - 24), !0);
        case 62:
          return 8 === dm && (null === (Zm = xm.recorderEvent) || void 0 === Zm || Zm.call(xm, SH.what(Hm, Um), SH.kind(Hm, Um), SH.save(Hm, Um)), !0);
        default:
          return !1
      }
    }
    const FU = {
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
    let hU = new Uint8Array(0);

    function bU(mm) {
      return hU.buffer !== mm.buffer && (hU = new Uint8Array(mm.buffer)), hU
    }

    function aU(mm, Hm, Um) {
      const dm = mm.Lb(66, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint8(dm + 0, Um), !0
    }

    function kU(mm, Hm, Um) {
      const dm = mm.Lb(67, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function RU(mm, Hm, Um) {
      const dm = mm.Lb(68, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint8(dm + 0, Um), !0
    }

    function lU(mm, Hm, Um, dm) {
      const xm = mm.Lb(69, Hm, 4 + dm.length);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setUint8(xm + 0, Um), bU(Am).set(dm, Am.byteOffset + xm + 4), !0
    }

    function IU(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(128, Hm, 4 + xm.length);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setUint8(Am + 0, Um), Dm.setUint16(Am + 2, dm, !0), bU(Dm).set(xm, Dm.byteOffset + Am + 4), !0
    }

    function NU(mm, Hm, Um) {
      const dm = mm.Lb(131, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setInt32(dm + 0, Um, !0), !0
    }

    function sU(mm, Hm, Um) {
      const dm = mm.Lb(132, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function pU(mm, Hm, Um) {
      const dm = mm.Lb(133, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function MU(mm, Hm, Um) {
      const dm = mm.Lb(144, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint8(dm + 0, Um), !0
    }

    function KU(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(145, Hm, 12);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setInt32(Am + 0, Um, !0), Dm.setInt32(Am + 4, dm, !0), Dm.setInt32(Am + 8, xm, !0), !0
    }

    function QU(mm, Hm, Um, dm) {
      const xm = mm.Lb(256, Hm, 4 + dm.length);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setUint16(xm + 0, Um, !0), bU(Am).set(dm, Am.byteOffset + xm + 4), !0
    }

    function qU(mm, Hm, Um) {
      const dm = mm.Lb(258, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint8(dm + 0, Um), !0
    }

    function cU(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
      const Lm = mm.Lb(320, Hm, 48 + Pm.length);
      if (Lm < 0) return !1;
      const Fm = mm.view;
      Fm.setUint32(Lm + 0, Um, !0), Fm.setUint16(Lm + 4, dm, !0), Fm.setUint16(Lm + 6, xm, !0), Fm.setUint32(Lm + 8, Am, !0);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat64(Lm + 12 + 8 * hm, Dm[hm], !0);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat32(Lm + 36 + 4 * hm, Bm[hm], !0);
      return bU(Fm).set(Pm, Fm.byteOffset + Lm + 48), !0
    }

    function vU(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
      const Lm = mm.Lb(321, Hm, 48 + Pm.length);
      if (Lm < 0) return !1;
      const Fm = mm.view;
      Fm.setUint32(Lm + 0, Um, !0), Fm.setInt32(Lm + 4, dm, !0), Fm.setUint16(Lm + 8, xm, !0), Fm.setUint16(Lm + 10, Am, !0);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat64(Lm + 12 + 8 * hm, Dm[hm], !0);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat32(Lm + 36 + 4 * hm, Bm[hm], !0);
      return bU(Fm).set(Pm, Fm.byteOffset + Lm + 48), !0
    }

    function XU(mm, Hm, Um, dm, xm, Am, Dm) {
      const Bm = mm.Lb(322, Hm, 44 + Dm.length);
      if (Bm < 0) return !1;
      const Pm = mm.view;
      Pm.setUint32(Bm + 0, Um, !0), Pm.setUint32(Bm + 4, dm, !0);
      for (let Lm = 0; Lm < 3; Lm++) Pm.setFloat64(Bm + 8 + 8 * Lm, xm[Lm], !0);
      for (let Lm = 0; Lm < 3; Lm++) Pm.setFloat32(Bm + 32 + 4 * Lm, Am[Lm], !0);
      return bU(Pm).set(Dm, Pm.byteOffset + Bm + 44), !0
    }

    function tU(mm, Hm, Um) {
      const dm = mm.Lb(323, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function jU(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.Lb(324, Hm, 32 + Am.length);
      if (Dm < 0) return !1;
      const Bm = mm.view;
      Bm.setUint32(Dm + 0, Um, !0), Bm.setUint32(Dm + 4, dm, !0);
      for (let Pm = 0; Pm < 3; Pm++) Bm.setFloat64(Dm + 8 + 8 * Pm, xm[Pm], !0);
      return bU(Bm).set(Am, Bm.byteOffset + Dm + 32), !0
    }

    function ZU(mm, Hm) {
      return !(mm.Lb(325, Hm, 0) < 0)
    }

    function CU(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.Lb(384, Hm, 16);
      if (Dm < 0) return !1;
      const Bm = mm.view;
      return Bm.setUint32(Dm + 0, Um, !0), Bm.setUint32(Dm + 4, dm, !0), Bm.setFloat32(Dm + 8, xm, !0), Bm.setFloat32(Dm + 12, Am, !0), !0
    }

    function nU(mm, Hm, Um, dm, xm, Am, Dm) {
      const Bm = mm.Lb(385, Hm, 36 + Dm.length);
      if (Bm < 0) return !1;
      const Pm = mm.view;
      Pm.setUint32(Bm + 0, Um, !0), Pm.setUint32(Bm + 4, dm, !0);
      for (let Lm = 0; Lm < 3; Lm++) Pm.setFloat64(Bm + 8 + 8 * Lm, xm[Lm], !0);
      return Pm.setUint32(Bm + 32, Am, !0), bU(Pm).set(Dm, Pm.byteOffset + Bm + 36), !0
    }

    function oU(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
      const Lm = mm.Lb(386, Hm, 56 + Pm.length);
      if (Lm < 0) return !1;
      const Fm = mm.view;
      Fm.setUint32(Lm + 0, Um, !0), Fm.setUint8(Lm + 4, dm);
      for (let hm = 0; hm < 4; hm++) Fm.setFloat32(Lm + 8 + 4 * hm, xm[hm], !0);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat64(Lm + 24 + 8 * hm, Am[hm], !0);
      return Fm.setUint32(Lm + 48, Dm, !0), Fm.setUint32(Lm + 52, Bm, !0), bU(Fm).set(Pm, Fm.byteOffset + Lm + 56), !0
    }

    function zU(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
      const Lm = mm.Lb(387, Hm, 56);
      if (Lm < 0) return !1;
      const Fm = mm.view;
      Fm.setUint32(Lm + 0, Um, !0), Fm.setUint16(Lm + 4, dm, !0), Fm.setUint8(Lm + 6, xm);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat64(Lm + 8 + 8 * hm, Am[hm], !0);
      for (let hm = 0; hm < 2; hm++) Fm.setFloat32(Lm + 32 + 4 * hm, Dm[hm], !0);
      Fm.setFloat32(Lm + 40, Bm, !0);
      for (let hm = 0; hm < 3; hm++) Fm.setFloat32(Lm + 44 + 4 * hm, Pm[hm], !0);
      return !0
    }

    function JU(mm, Hm, Um) {
      const dm = mm.Lb(388, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function uU(mm, Hm, Um, dm) {
      const xm = mm.Lb(389, Hm, 8);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setInt32(xm + 0, Um, !0), Am.setFloat32(xm + 4, dm, !0), !0
    }

    function TU(mm, Hm, Um, dm) {
      const xm = mm.Lb(390, Hm, 8);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setInt32(xm + 0, Um, !0), Am.setFloat32(xm + 4, dm, !0), !0
    }

    function eU(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.Lb(391, Hm, 12);
      if (Dm < 0) return !1;
      const Bm = mm.view;
      return Bm.setFloat32(Dm + 0, Um, !0), Bm.setFloat32(Dm + 4, dm, !0), Bm.setUint8(Dm + 8, xm), Bm.setUint8(Dm + 9, Am), !0
    }

    function SU(mm, Hm, Um) {
      const dm = mm.Lb(392, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function rU(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(393, Hm, 12);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setUint32(Am + 0, Um, !0), Dm.setUint16(Am + 4, dm, !0), Dm.setFloat32(Am + 8, xm, !0), !0
    }

    function gU(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm) {
      const am = mm.Lb(394, Hm, 60 + bm.length);
      if (am < 0) return !1;
      const km = mm.view;
      km.setUint32(am + 0, Um, !0), km.setUint16(am + 4, dm, !0), km.setUint8(am + 6, xm), km.setUint8(am + 7, Am);
      for (let Rm = 0; Rm < 3; Rm++) km.setFloat64(am + 8 + 8 * Rm, Dm[Rm], !0);
      km.setFloat32(am + 32, Bm, !0), km.setInt32(am + 36, Pm, !0);
      for (let Rm = 0; Rm < 3; Rm++) km.setFloat32(am + 40 + 4 * Rm, Lm[Rm], !0);
      return km.setFloat32(am + 52, Fm, !0), km.setFloat32(am + 56, hm, !0), bU(km).set(bm, km.byteOffset + am + 60), !0
    }

    function yU(mm, Hm, Um) {
      const dm = mm.Lb(398, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setUint32(dm + 0, Um, !0), !0
    }

    function EU(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(399, Hm, 12);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setUint32(Am + 0, Um, !0), Dm.setUint32(Am + 4, dm, !0), Dm.setFloat32(Am + 8, xm, !0), !0
    }

    function VU(mm, Hm, Um) {
      const dm = mm.Lb(400, Hm, 128);
      if (dm < 0) return !1;
      const xm = mm.view;
      for (let Am = 0; Am < 32; Am++) xm.setFloat32(dm + 0 + 4 * Am, Um[Am], !0);
      return !0
    }

    function WU(mm, Hm, Um) {
      const dm = mm.Lb(448, Hm, 4);
      if (dm < 0) return !1;
      return mm.view.setFloat32(dm + 0, Um, !0), !0
    }

    function OU(mm, Hm, Um, dm) {
      const xm = mm.Lb(450, Hm, 12);
      if (xm < 0) return !1;
      const Am = mm.view;
      for (let Dm = 0; Dm < 2; Dm++) Am.setFloat32(xm + 0 + 4 * Dm, Um[Dm], !0);
      return Am.setUint8(xm + 8, dm), !0
    }

    function fU(mm, Hm, Um, dm) {
      const xm = mm.Lb(452, Hm, 8);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setFloat32(xm + 0, Um, !0), Am.setUint8(xm + 4, dm), !0
    }

    function GU(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(454, Hm, 4);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setUint8(Am + 0, Um), Dm.setUint8(Am + 1, dm), Dm.setUint8(Am + 2, xm), !0
    }

    function wU(mm, Hm, Um, dm) {
      const xm = mm.Lb(455, Hm, 40);
      if (xm < 0) return !1;
      const Am = mm.view;
      for (let Dm = 0; Dm < 9; Dm++) Am.setInt32(xm + 0 + 4 * Dm, Um[Dm], !0);
      return Am.setUint32(xm + 36, dm, !0), !0
    }

    function YU(mm, Hm, Um, dm) {
      const xm = mm.Lb(456, Hm, 8);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setFloat32(xm + 0, Um, !0), Am.setUint8(xm + 4, dm), !0
    }

    function iU(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(457, Hm, 16);
      if (Am < 0) return !1;
      const Dm = mm.view;
      for (let Bm = 0; Bm < 3; Bm++) Dm.setInt32(Am + 0 + 4 * Bm, Um[Bm], !0);
      for (let Bm = 0; Bm < 3; Bm++) Dm.setInt8(Am + 12 + 1 * Bm, dm[Bm]);
      return Dm.setUint8(Am + 15, xm), !0
    }

    function md(mm, Hm, Um, dm) {
      const xm = mm.Lb(458, Hm, 16);
      if (xm < 0) return !1;
      const Am = mm.view;
      for (let Dm = 0; Dm < 3; Dm++) Am.setFloat32(xm + 0 + 4 * Dm, Um[Dm], !0);
      return Am.setFloat32(xm + 12, dm, !0), !0
    }

    function Hd(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(459, Hm, 12);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setInt32(Am + 0, Um, !0), Dm.setUint32(Am + 4, dm, !0), Dm.setUint8(Am + 8, xm), !0
    }

    function Ud(mm, Hm, Um, dm) {
      const xm = mm.Lb(530, Hm, 4 + dm.length);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setUint8(xm + 0, Um), bU(Am).set(dm, Am.byteOffset + xm + 4), !0
    }

    function dd(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.Lb(531, Hm, 12 + Am.length);
      if (Dm < 0) return !1;
      const Bm = mm.view;
      return Bm.setFloat32(Dm + 0, Um, !0), Bm.setFloat32(Dm + 4, dm, !0), Bm.setUint32(Dm + 8, xm, !0), bU(Bm).set(Am, Bm.byteOffset + Dm + 12), !0
    }

    function xd(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.Lb(532, Hm, 12 + Am.length);
      if (Dm < 0) return !1;
      const Bm = mm.view;
      return Bm.setInt32(Dm + 0, Um, !0), Bm.setInt32(Dm + 4, dm, !0), Bm.setUint32(Dm + 8, xm, !0), bU(Bm).set(Am, Bm.byteOffset + Dm + 12), !0
    }

    function Ad(mm, Hm, Um, dm, xm) {
      const Am = mm.Lb(533, Hm, 8 + xm.length);
      if (Am < 0) return !1;
      const Dm = mm.view;
      return Dm.setInt32(Am + 0, Um, !0), Dm.setInt32(Am + 4, dm, !0), bU(Dm).set(xm, Dm.byteOffset + Am + 8), !0
    }

    function Dd(mm, Hm) {
      return !(mm.Lb(576, Hm, 0) < 0)
    }

    function Bd(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.Lb(577, Hm, 36 + Am.length);
      if (Dm < 0) return !1;
      const Bm = mm.view;
      Bm.setUint8(Dm + 0, Um);
      for (let Pm = 0; Pm < 16; Pm++) Bm.setUint8(Dm + 4 + 1 * Pm, dm[Pm]);
      for (let Pm = 0; Pm < 16; Pm++) Bm.setUint8(Dm + 20 + 1 * Pm, xm[Pm]);
      return bU(Bm).set(Am, Bm.byteOffset + Dm + 36), !0
    }

    function Pd(mm, Hm, Um, dm) {
      const xm = mm.Lb(578, Hm, 4 + dm.length);
      if (xm < 0) return !1;
      const Am = mm.view;
      return Am.setUint8(xm + 0, Um), bU(Am).set(dm, Am.byteOffset + xm + 4), !0
    }

    function Ld(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
      const Pm = mm.Lb(579, Hm, 36);
      if (Pm < 0) return !1;
      const Lm = mm.view;
      return Lm.setFloat64(Pm + 0, Um, !0), Lm.setFloat64(Pm + 8, dm, !0), Lm.setFloat64(Pm + 16, xm, !0), Lm.setFloat64(Pm + 24, Am, !0), Lm.setUint16(Pm + 32, Dm, !0), Lm.setUint8(Pm + 34, Bm), !0
    }
    class Fd {
      constructor(mm, Hm) {
        this.core = mm, this.afterCall = Hm
      }
      canModify(mm, Hm, Um) {
        const dm = this.core.VY(mm, Hm, Um);
        return this.afterCall(), dm
      }
      terrainBlocked(mm, Hm, Um, dm, xm) {
        const Am = this.core.jmm(mm, Hm, Um, dm, xm);
        return this.afterCall(), Am
      }
      rb(mm, Hm, Um, dm) {
        const xm = this.core.Dmm(mm, Hm, Um, dm);
        return this.afterCall(), xm
      }
      blockData(mm, Hm, Um) {
        const dm = this.core.pY(mm, Hm, Um);
        return this.afterCall(), dm
      }
      cameraSweep(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = this.core.rY(mm, Hm, Um, dm, xm, Am, Dm);
        return this.afterCall(), Bm
      }
      hasServerTarget(mm) {
        const Hm = this.core.L_(mm);
        return this.afterCall(), Hm
      }
      entityInteractable(mm) {
        const Hm = this.core.W8(mm);
        return this.afterCall(), Hm
      }
      entityCrouching(mm) {
        const Hm = this.core.u6(mm);
        return this.afterCall(), Hm
      }
      entityDrawn(mm) {
        const Hm = this.core.Y1(mm);
        return this.afterCall(), Hm
      }
      predictServerPosition(mm, Hm, Um, dm) {
        const xm = this.core.T_(mm, Hm, Um, dm);
        return this.afterCall(), xm
      }
      setOtherEntitySetting(mm, Hm, Um) {
        const dm = this.core.hmm(mm, Hm, Um);
        return this.afterCall(), dm
      }
      entityInfoBatch(mm) {
        const Hm = this.core.K8(mm);
        return this.afterCall(), Hm
      }
      entityName(mm) {
        const Hm = this.core.I3(mm);
        return this.afterCall(), Hm
      }
      hasEffect(mm, Hm) {
        const Um = this.core.P_(mm, Hm);
        return this.afterCall(), Um
      }
      scratchPtr() {
        const mm = this.core.Umm();
        return this.afterCall(), mm
      }
      invSwap(mm, Hm) {
        const Um = this.core.N_(mm, Hm);
        return this.afterCall(), Um
      }
      invMove(mm, Hm, Um) {
        const dm = this.core.k_(mm, Hm, Um);
        return this.afterCall(), dm
      }
      invQuickMove(mm, Hm, Um, dm) {
        const xm = this.core.R_(mm, Hm, Um, dm);
        return this.afterCall(), xm
      }
      invRemove(mm, Hm, Um) {
        const dm = this.core.l_(mm, Hm, Um);
        return this.afterCall(), dm
      }
      invEnchant(mm, Hm, Um, dm, xm) {
        const Am = this.core.b_(mm, Hm, Um, dm, xm);
        return this.afterCall(), Am
      }
      craft(mm, Hm, Um) {
        const dm = this.core.craft(mm, Hm, Um);
        return this.afterCall(), dm
      }
      salvage(mm, Hm, Um) {
        const dm = this.core.salvage(mm, Hm, Um);
        return this.afterCall(), dm
      }
      selectSlot(mm) {
        const Hm = this.core.dmm(mm);
        return this.afterCall(), Hm
      }
      closeChest() {
        const mm = this.core.fY();
        return this.afterCall(), mm
      }
      itemAttributesBatch(mm) {
        const Hm = this.core.p_(mm);
        return this.afterCall(), Hm
      }
      itemNames() {
        const mm = this.core.eC();
        return this.afterCall(), mm
      }
      blockProps() {
        const mm = this.core.TY();
        return this.afterCall(), mm
      }
      itemProps() {
        const mm = this.core.M_();
        return this.afterCall(), mm
      }
      salvageRecipe(mm) {
        const Hm = this.core.mmm(mm);
        return this.afterCall(), Hm
      }
      craftingView(mm, Hm, Um) {
        const dm = this.core.K4(mm, Hm, Um);
        return this.afterCall(), dm
      }
      directorView() {
        const mm = this.core.W4();
        return this.afterCall(), mm
      }
      directorDefaultPose() {
        const mm = this.core.q4();
        return this.afterCall(), mm
      }
      directorEntity(mm) {
        const Hm = this.core.o4(mm);
        return this.afterCall(), Hm
      }
      directorPose(mm, Hm, Um, dm, xm, Am) {
        const Dm = this.core.u4(mm, Hm, Um, dm, xm, Am);
        return this.afterCall(), Dm
      }
      passTimings(mm) {
        const Hm = this.core.j_(mm);
        return this.afterCall(), Hm
      }
      drawCensus() {
        const mm = this.core.I6();
        return this.afterCall(), mm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);