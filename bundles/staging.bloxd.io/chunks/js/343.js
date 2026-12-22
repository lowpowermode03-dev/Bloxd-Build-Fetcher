export const id = 343;
export const ids = [343];
export const modules = {
  44048: (FF, LF, yF) => {
    yF.d(LF, {
      $: () => iL,
      $e: () => gy,
      $f: () => My,
      A: () => SF,
      Ab: () => pL,
      Ac: () => rL,
      Ae: () => Dy,
      Bb: () => VF,
      Bd: () => eL,
      Ce: () => iy,
      D: () => OL,
      Db: () => bF,
      Df: () => ey,
      Eb: () => vL,
      Ec: () => fF,
      Ed: () => lL,
      Ef: () => Ty,
      Fb: () => xF,
      Fc: () => HL,
      Fe: () => ny,
      G: () => AF,
      Ge: () => hy,
      Hb: () => Fy,
      Hf: () => cy,
      Id: () => zF,
      J: () => VL,
      Jc: () => uL,
      Je: () => Py,
      K: () => tF,
      Kb: () => PF,
      L: () => kF,
      Ld: () => AL,
      Lf: () => my,
      Mb: () => iF,
      Mc: () => yL,
      Me: () => oy,
      N: () => XF,
      Nb: () => TF,
      Nd: () => YL,
      O: () => oL,
      Oc: () => gF,
      Pd: () => zL,
      Pf: () => Qy,
      Qb: () => LL,
      Qe: () => By,
      Rd: () => FL,
      Re: () => zy,
      S: () => CF,
      Sc: () => MF,
      Se: () => uE,
      Sf: () => Sy,
      T: () => sF,
      Tb: () => GL,
      V: () => HE,
      Vd: () => dF,
      W: () => dL,
      Wc: () => EF,
      Wd: () => oF,
      We: () => qy,
      Wf: () => Gy,
      Xb: () => OF,
      Xc: () => qF,
      Y: () => YF,
      Yc: () => ZL,
      Zc: () => eF,
      Zd: () => wF,
      Zf: () => Ky,
      _: () => TL,
      _b: () => nF,
      _d: () => rF,
      _e: () => Xy,
      _f: () => Ry,
      ad: () => GF,
      ae: () => uy,
      bc: () => UL,
      bd: () => JF,
      be: () => ZE,
      bg: () => jy,
      cb: () => jF,
      d: () => UF,
      dc: () => vF,
      df: () => ky,
      eb: () => xL,
      ed: () => Uy,
      fd: () => Zy,
      fe: () => dy,
      ff: () => ty,
      fg: () => vy,
      g: () => ZF,
      gd: () => aF,
      gg: () => ly,
      hc: () => QF,
      i: () => RF,
      ib: () => mF,
      ic: () => NL,
      ie: () => by,
      if: () => fy,
      jb: () => Ey,
      jf: () => FE,
      kd: () => DF,
      ke: () => wy,
      kg: () => Ay,
      l: () => cF,
      ld: () => IF,
      lf: () => pE,
      mb: () => Vy,
      mc: () => HF,
      md: () => KF,
      me: () => sy,
      nc: () => SL,
      nf: () => yE,
      of: () => VE,
      og: () => Jy,
      p: () => Hy,
      pb: () => hF,
      pc: () => BF,
      pe: () => Cy,
      pf: () => LE,
      qd: () => WF,
      r: () => py,
      sb: () => yy,
      sf: () => EE,
      t: () => pF,
      tc: () => lF,
      td: () => JL,
      te: () => Yy,
      ub: () => Ly,
      v: () => BL,
      ve: () => Oy,
      vf: () => UE,
      x: () => sL,
      xb: () => CL,
      xc: () => jL,
      xd: () => uF,
      xe: () => Iy,
      xf: () => xy,
      yc: () => EL,
      yd: () => NF,
      ze: () => Wy,
      zf: () => ay
    });
    const EF = -2147483648,
      VF = 12,
      UF = 12,
      ZF = 4095,
      pF = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      uF = {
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
      HF = {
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
      NF = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      rF = {
        Alive: 16
      },
      AF = 32,
      CF = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      JF = {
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
      GF = 4294967295,
      eF = 0,
      bF = 4294967295,
      vF = 4,
      QF = 123,
      MF = -2147483648,
      wF = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      aF = 51,
      RF = 5,
      qF = 4294967295,
      gF = 4294967295,
      fF = 128,
      tF = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      XF = 16,
      kF = 255,
      PF = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      nF = {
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
      IF = {
        Hotbar: 256,
        Drop: 257
      },
      DF = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      WF = {
        Rate: 0,
        Gyro: 1
      },
      KF = {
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
      cF = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      mF = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      hF = {
        LookPointed: 1,
        Held: 2
      },
      zF = 3,
      BF = {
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
      oF = {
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
      sF = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      SF = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      lF = {
        Stackable: 1
      },
      OF = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      jF = {
        Detail: 1,
        RoomForOne: 2
      },
      YF = {
        HaveIngredients: 1,
        Listed: 2
      },
      xF = {
        HasOpts: 1
      },
      TF = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      iF = {
        Up: 1,
        Down: 2
      },
      dF = {
        TwoD: 1,
        Loop: 2
      },
      FL = {
        StopAfter: 1
      },
      LL = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      yL = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      EL = 255,
      VL = 65535,
      UL = 255,
      ZL = 65535,
      pL = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      uL = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      HL = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      NL = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      rL = 4294967295,
      AL = 4294967295,
      CL = 255,
      JL = {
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
      GL = {
        critical: 123
      },
      eL = 4294967295,
      bL = {
        BYTES: 4,
        Kr: (FF, LF) => FF.getUint32(LF + 0, !0)
      },
      vL = {
        BYTES: 12,
        serverId: (FF, LF) => FF.getInt32(LF + 0, !0),
        index: (FF, LF) => FF.getUint32(LF + 4, !0),
        kind: (FF, LF) => FF.getUint16(LF + 8, !0)
      },
      QL = {
        BYTES: 20,
        pos: (FF, LF, yF) => FF.getInt32(LF + 0 + 4 * yF, !0),
        actual: (FF, LF) => FF.getUint32(LF + 12, !0),
        dataLen: (FF, LF) => FF.getUint32(LF + 16, !0)
      },
      ML = {
        BYTES: 20,
        what: (FF, LF) => FF.getUint8(LF + 0),
        value: (FF, LF) => FF.getInt16(LF + 2, !0),
        pos: (FF, LF, yF) => FF.getInt32(LF + 4 + 4 * yF, !0),
        block: (FF, LF) => FF.getUint32(LF + 16, !0)
      },
      wL = {
        BYTES: 4,
        item: (FF, LF) => FF.getUint16(LF + 0, !0),
        slot: (FF, LF) => FF.getUint8(LF + 2)
      },
      aL = {
        BYTES: 16,
        target: (FF, LF) => FF.getInt32(LF + 0, !0),
        damage: (FF, LF) => FF.getFloat32(LF + 4, !0),
        distance: (FF, LF) => FF.getFloat32(LF + 8, !0),
        crit: (FF, LF) => FF.getUint8(LF + 12)
      },
      RL = {
        BYTES: 4,
        slot: (FF, LF) => FF.getUint16(LF + 0, !0)
      },
      qL = {
        BYTES: 20,
        what: (FF, LF) => FF.getUint8(LF + 0),
        value: (FF, LF) => FF.getInt16(LF + 2, !0),
        pos: (FF, LF, yF) => FF.getInt32(LF + 4 + 4 * yF, !0),
        block: (FF, LF) => FF.getUint32(LF + 16, !0)
      },
      gL = {
        BYTES: 12,
        serverId: (FF, LF) => FF.getInt32(LF + 0, !0),
        index: (FF, LF) => FF.getUint32(LF + 4, !0),
        what: (FF, LF) => FF.getUint16(LF + 8, !0)
      },
      fL = {
        BYTES: 24,
        cx: (FF, LF) => FF.getInt32(LF + 0, !0),
        cy: (FF, LF) => FF.getInt32(LF + 4, !0),
        cz: (FF, LF) => FF.getInt32(LF + 8, !0),
        slot: (FF, LF) => FF.getUint32(LF + 12, !0),
        generation: (FF, LF) => FF.getUint32(LF + 16, !0),
        flags: (FF, LF) => FF.getUint32(LF + 20, !0)
      },
      tL = {
        BYTES: 44,
        pos: (FF, LF, yF) => FF.getFloat64(LF + 0 + 8 * yF, !0),
        sound: (FF, LF) => FF.getUint16(LF + 24, !0),
        flags: (FF, LF) => FF.getUint16(LF + 26, !0),
        handle: (FF, LF) => FF.getUint32(LF + 28, !0),
        volume: (FF, LF) => FF.getFloat32(LF + 32, !0),
        rate: (FF, LF) => FF.getFloat32(LF + 36, !0),
        refDist: (FF, LF) => FF.getFloat32(LF + 40, !0)
      },
      XL = {
        BYTES: 28,
        pos: (FF, LF, yF) => FF.getFloat64(LF + 0 + 8 * yF, !0),
        handle: (FF, LF) => FF.getUint32(LF + 24, !0)
      },
      kL = {
        BYTES: 16,
        handle: (FF, LF) => FF.getUint32(LF + 0, !0),
        volume: (FF, LF) => FF.getFloat32(LF + 4, !0),
        rate: (FF, LF) => FF.getFloat32(LF + 8, !0),
        refDist: (FF, LF) => FF.getFloat32(LF + 12, !0)
      },
      PL = {
        BYTES: 12,
        handle: (FF, LF) => FF.getUint32(LF + 0, !0),
        to: (FF, LF) => FF.getFloat32(LF + 4, !0),
        ms: (FF, LF) => FF.getUint16(LF + 8, !0),
        flags: (FF, LF) => FF.getUint16(LF + 10, !0)
      },
      nL = {
        BYTES: 4,
        handle: (FF, LF) => FF.getUint32(LF + 0, !0)
      },
      IL = {
        BYTES: 8,
        reason: (FF, LF) => FF.getUint8(LF + 0),
        code: (FF, LF) => FF.getUint8(LF + 1),
        version: (FF, LF) => FF.getUint32(LF + 4, !0)
      },
      DL = {
        BYTES: 4,
        key: (FF, LF) => FF.getUint8(LF + 0),
        tag: (FF, LF) => FF.getUint8(LF + 1)
      },
      WL = {
        BYTES: 16,
        save: (FF, LF) => FF.getUint32(LF + 0, !0),
        index: (FF, LF) => FF.getUint32(LF + 4, !0),
        ptr: (FF, LF) => FF.getUint32(LF + 8, !0),
        len: (FF, LF) => FF.getUint32(LF + 12, !0)
      },
      KL = {
        BYTES: 16,
        save: (FF, LF) => FF.getUint32(LF + 0, !0),
        kind: (FF, LF) => FF.getUint8(LF + 4),
        parts: (FF, LF) => FF.getUint32(LF + 8, !0),
        bytes: (FF, LF) => FF.getUint32(LF + 12, !0)
      },
      cL = {
        BYTES: 4,
        totalTicks: (FF, LF) => FF.getUint32(LF + 0, !0)
      },
      mL = {
        BYTES: 24,
        what: (FF, LF) => FF.getUint8(LF + 0),
        int: (FF, LF) => FF.getInt32(LF + 4, !0),
        x: (FF, LF) => FF.getFloat64(LF + 8, !0),
        y: (FF, LF) => FF.getFloat64(LF + 16, !0)
      },
      hL = {
        BYTES: 8,
        what: (FF, LF) => FF.getUint8(LF + 0),
        kind: (FF, LF) => FF.getUint8(LF + 1),
        save: (FF, LF) => FF.getUint32(LF + 4, !0)
      },
      zL = {
        BYTES: 4,
        xN: (FF, LF) => FF.getUint16(LF + 0, !0)
      },
      BL = {
        BYTES: 360,
        eye: (FF, LF, yF) => FF.getFloat64(LF + 0 + 8 * yF, !0),
        localPos: (FF, LF, yF) => FF.getFloat64(LF + 24 + 8 * yF, !0),
        oLF: (FF, LF, yF) => FF.getFloat64(LF + 48 + 8 * yF, !0),
        viewProj: (FF, LF, yF) => FF.getFloat32(LF + 72 + 4 * yF, !0),
        origin: (FF, LF, yF) => FF.getInt32(LF + 136 + 4 * yF, !0),
        heading: (FF, LF) => FF.getFloat32(LF + 148, !0),
        pitch: (FF, LF) => FF.getFloat32(LF + 152, !0),
        tanHalfFovX: (FF, LF) => FF.getFloat32(LF + 156, !0),
        tanHalfFovY: (FF, LF) => FF.getFloat32(LF + 160, !0),
        viewportCss: (FF, LF, yF) => FF.getFloat32(LF + 164 + 4 * yF, !0),
        localVel: (FF, LF, yF) => FF.getFloat32(LF + 172 + 4 * yF, !0),
        actionDir: (FF, LF, yF) => FF.getFloat32(LF + 184 + 4 * yF, !0),
        localId: (FF, LF) => FF.getInt32(LF + 196, !0),
        playerFlags: (FF, LF) => FF.getUint32(LF + 200, !0),
        targetBlock: (FF, LF, yF) => FF.getInt32(LF + 204 + 4 * yF, !0),
        targetAdjacent: (FF, LF, yF) => FF.getInt32(LF + 216 + 4 * yF, !0),
        targetBlockId: (FF, LF) => FF.getUint32(LF + 228, !0),
        targetNormal: (FF, LF, yF) => FF.getInt8(LF + 232 + 1 * yF),
        targetFlags: (FF, LF) => FF.getUint8(LF + 235),
        pickedEntity: (FF, LF) => FF.getInt32(LF + 236, !0),
        breakingPos: (FF, LF, yF) => FF.getInt32(LF + 240 + 4 * yF, !0),
        breakingProgress: (FF, LF) => FF.getFloat32(LF + 252, !0),
        xI: (FF, LF) => FF.getUint16(LF + 256, !0),
        selectedSlot: (FF, LF) => FF.getUint8(LF + 258),
        heldFlags: (FF, LF) => FF.getUint8(LF + 259),
        heldAttrVersion: (FF, LF) => FF.getUint32(LF + 260, !0),
        inventoryVersion: (FF, LF) => FF.getUint32(LF + 264, !0),
        effectsVersion: (FF, LF) => FF.getUint32(LF + 268, !0),
        entitiesVersion: (FF, LF) => FF.getUint32(LF + 272, !0),
        entRenderPtr: (FF, LF) => FF.getUint32(LF + 276, !0),
        entCapacity: (FF, LF) => FF.getUint32(LF + 280, !0),
        frameMs: (FF, LF) => FF.getFloat32(LF + 284, !0),
        fps: (FF, LF) => FF.getFloat32(LF + 288, !0),
        entVisPtr: (FF, LF) => FF.getUint32(LF + 292, !0),
        momentumFrac: (FF, LF) => FF.getFloat32(LF + 296, !0),
        chunkSlotsPtr: (FF, LF) => FF.getUint32(LF + 300, !0),
        chunkSlotsLen: (FF, LF) => FF.getUint32(LF + 304, !0),
        walkThroughPtr: (FF, LF) => FF.getUint32(LF + 308, !0),
        walkThroughLen: (FF, LF) => FF.getUint32(LF + 312, !0),
        audioViewPtr: (FF, LF) => FF.getUint32(LF + 316, !0),
        inventoryViewPtr: (FF, LF) => FF.getUint32(LF + 320, !0),
        eventOverflowGen: (FF, LF) => FF.getUint32(LF + 324, !0),
        eventOverflowMask: (FF, LF) => FF.getUint32(LF + 328, !0),
        promptEntity: (FF, LF) => FF.getInt32(LF + 332, !0),
        replayViewPtr: (FF, LF) => FF.getUint32(LF + 336, !0),
        slotIcon: (FF, LF) => FF.getUint32(LF + 340, !0),
        localDeaths: (FF, LF) => FF.getUint32(LF + 344, !0),
        cameraFar: (FF, LF) => FF.getFloat32(LF + 348, !0),
        gliderBoostFuel: (FF, LF) => FF.getUint32(LF + 352, !0),
        interactLabel: (FF, LF) => FF.getUint16(LF + 356, !0),
        interactIcon: (FF, LF) => FF.getUint16(LF + 358, !0)
      },
      oL = {
        BYTES: 16,
        voxelsPtr: (FF, LF) => FF.getUint32(LF + 0, !0),
        version: (FF, LF) => FF.getUint32(LF + 4, !0),
        generation: (FF, LF) => FF.getUint32(LF + 8, !0),
        held: (FF, LF) => FF.getUint32(LF + 12, !0)
      },
      sL = {
        BYTES: 64,
        listener: (FF, LF, yF) => FF.getFloat64(LF + 0 + 8 * yF, !0),
        forward: (FF, LF, yF) => FF.getFloat32(LF + 24 + 4 * yF, !0),
        up: (FF, LF, yF) => FF.getFloat32(LF + 36 + 4 * yF, !0),
        dropped: (FF, LF) => FF.getUint32(LF + 48, !0),
        unfollowed: (FF, LF) => FF.getUint32(LF + 52, !0),
        underwater: (FF, LF) => FF.getUint32(LF + 56, !0),
        waterNear: (FF, LF) => FF.getUint32(LF + 60, !0)
      },
      SL = {
        BYTES: 8,
        item: (FF, LF) => FF.getUint16(LF + 0, !0),
        amount: (FF, LF) => FF.getUint16(LF + 2, !0),
        attrVersion: (FF, LF) => FF.getUint32(LF + 4, !0)
      },
      lL = {
        BYTES: 76,
        version: (FF, LF) => FF.getUint32(LF + 0, !0),
        state: (FF, LF) => FF.getUint8(LF + 4),
        cameraMode: (FF, LF) => FF.getUint8(LF + 5),
        Kr: (FF, LF) => FF.getUint32(LF + 8, !0),
        totalTicks: (FF, LF) => FF.getUint32(LF + 12, !0),
        speed: (FF, LF) => FF.getFloat32(LF + 16, !0),
        markIn: (FF, LF) => FF.getUint32(LF + 20, !0),
        markOut: (FF, LF) => FF.getUint32(LF + 24, !0),
        editVersion: (FF, LF) => FF.getUint32(LF + 28, !0),
        drops: (FF, LF, yF) => FF.getUint32(LF + 32 + 4 * yF, !0)
      },
      OL = {
        BYTES: 6,
        flags: (FF, LF) => FF.getUint8(LF + 0),
        harvestType: (FF, LF) => FF.getUint8(LF + 1),
        harvestLevel: (FF, LF) => FF.getUint8(LF + 2),
        attachedTop: (FF, LF) => FF.getUint16(LF + 4, !0)
      },
      jL = {
        BYTES: 3,
        flags: (FF, LF) => FF.getUint8(LF + 0),
        harvests: (FF, LF) => FF.getUint8(LF + 1),
        level: (FF, LF) => FF.getUint8(LF + 2)
      },
      YL = {
        BYTES: 12,
        item: (FF, LF) => FF.getUint32(LF + 0, !0),
        amount: (FF, LF) => FF.getFloat64(LF + 4, !0)
      },
      xL = {
        BYTES: 16,
        recipes: (FF, LF) => FF.getUint32(LF + 0, !0),
        ingredients: (FF, LF) => FF.getUint32(LF + 4, !0),
        craftAllTimes: (FF, LF) => FF.getUint32(LF + 8, !0),
        flags: (FF, LF) => FF.getUint32(LF + 12, !0)
      },
      TL = {
        BYTES: 10,
        item: (FF, LF) => FF.getUint16(LF + 0, !0),
        recipe: (FF, LF) => FF.getUint16(LF + 2, !0),
        produces: (FF, LF) => FF.getUint16(LF + 4, !0),
        requires: (FF, LF) => FF.getUint16(LF + 6, !0),
        flags: (FF, LF) => FF.getUint8(LF + 8)
      },
      iL = {
        BYTES: 4,
        amount: (FF, LF) => FF.getUint16(LF + 0, !0),
        items: (FF, LF) => FF.getUint16(LF + 2, !0)
      },
      dL = {
        BYTES: 8,
        amount: (FF, LF) => FF.getUint32(LF + 0, !0),
        item: (FF, LF) => FF.getUint16(LF + 4, !0),
        from: (FF, LF) => FF.getUint16(LF + 6, !0)
      },
      Fy = {
        BYTES: 16,
        serverId: (FF, LF) => FF.getInt32(LF + 0, !0),
        len: (FF, LF) => FF.getUint32(LF + 4, !0),
        kind: (FF, LF) => FF.getUint16(LF + 8, !0),
        variation: (FF, LF) => FF.getUint16(LF + 10, !0),
        pose: (FF, LF) => FF.getUint8(LF + 12),
        meta: (FF, LF) => FF.getUint8(LF + 13),
        mesh: (FF, LF) => FF.getUint8(LF + 14),
        flags: (FF, LF) => FF.getUint8(LF + 15)
      },
      Ly = {
        BYTES: 104,
        terrainOpaque: (FF, LF) => FF.getUint32(LF + 0, !0),
        terrainTransparent: (FF, LF) => FF.getUint32(LF + 4, !0),
        terrainPack: (FF, LF) => FF.getUint32(LF + 8, !0),
        earthSky: (FF, LF) => FF.getUint32(LF + 12, !0),
        skyMeshes: (FF, LF) => FF.getUint32(LF + 16, !0),
        regular: (FF, LF) => FF.getUint32(LF + 20, !0),
        thin: (FF, LF) => FF.getUint32(LF + 24, !0),
        line: (FF, LF) => FF.getUint32(LF + 28, !0),
        text: (FF, LF) => FF.getUint32(LF + 32, !0),
        particles: (FF, LF) => FF.getUint32(LF + 36, !0),
        terrainParts: (FF, LF) => FF.getUint32(LF + 40, !0),
        terrainCompiling: (FF, LF) => FF.getUint32(LF + 44, !0),
        ringCopiesMax: (FF, LF) => FF.getUint32(LF + 48, !0),
        ringBusyWrites: (FF, LF) => FF.getUint32(LF + 52, !0),
        glCalls: (FF, LF) => FF.getUint32(LF + 56, !0),
        glDraws: (FF, LF) => FF.getUint32(LF + 60, !0),
        glBufferBinds: (FF, LF) => FF.getUint32(LF + 64, !0),
        glRangeBinds: (FF, LF) => FF.getUint32(LF + 68, !0),
        glAttributes: (FF, LF) => FF.getUint32(LF + 72, !0),
        glUniforms: (FF, LF) => FF.getUint32(LF + 76, !0),
        glBufferWrites: (FF, LF) => FF.getUint32(LF + 80, !0),
        glBufferBytes: (FF, LF) => FF.getUint32(LF + 84, !0),
        glTextureUploads: (FF, LF) => FF.getUint32(LF + 88, !0),
        glTextureBytes: (FF, LF) => FF.getUint32(LF + 92, !0),
        glPrograms: (FF, LF) => FF.getUint32(LF + 96, !0),
        glTextureBinds: (FF, LF) => FF.getUint32(LF + 100, !0)
      },
      yy = {
        BYTES: 16,
        fov: (FF, LF) => FF.getFloat32(LF + 0, !0),
        baseFov: (FF, LF) => FF.getFloat32(LF + 4, !0),
        aspect: (FF, LF) => FF.getFloat32(LF + 8, !0),
        bodyHeading: (FF, LF) => FF.getFloat32(LF + 12, !0)
      },
      Ey = {
        BYTES: 32,
        eye: (FF, LF, yF) => FF.getFloat64(LF + 0 + 8 * yF, !0),
        heading: (FF, LF) => FF.getFloat32(LF + 24, !0),
        pitch: (FF, LF) => FF.getFloat32(LF + 28, !0)
      },
      Vy = {
        BYTES: 56,
        feet: (FF, LF, yF) => FF.getFloat64(LF + 0 + 8 * yF, !0),
        eyeHeight: (FF, LF) => FF.getFloat32(LF + 24, !0),
        heading: (FF, LF) => FF.getFloat32(LF + 28, !0),
        headingIsDrawn: (FF, LF) => FF.getUint32(LF + 32, !0),
        pitch: (FF, LF) => FF.getFloat32(LF + 36, !0),
        lookHeading: (FF, LF) => FF.getFloat32(LF + 40, !0),
        armourWorn: (FF, LF) => FF.getUint32(LF + 44, !0),
        opacity: (FF, LF) => FF.getFloat32(LF + 48, !0)
      },
      Uy = 32,
      Zy = 63,
      py = {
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

    function uy(FF, LF, yF, EF, VF) {
      var UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF, vF, QF, MF, wF, aF, RF, qF, gF, fF, tF, XF, kF;
      switch (FF) {
        case 32:
          return 4 === EF && (null === (UF = VF.tickEnd) || void 0 === UF || UF.call(VF, bL.Kr(LF, yF)), !0);
        case 33:
          return 12 === EF && (null === (ZF = VF.entitySpawned) || void 0 === ZF || ZF.call(VF, vL.serverId(LF, yF), vL.index(LF, yF), vL.kind(LF, yF)), !0);
        case 34:
          return 12 === EF && (null === (pF = VF.entityDespawned) || void 0 === pF || pF.call(VF, vL.serverId(LF, yF), vL.index(LF, yF), vL.kind(LF, yF)), !0);
        case 39:
          return !(EF < 20) && (null === (uF = VF.changeBlockFail) || void 0 === uF || uF.call(VF, QL.pos(LF, yF, 0), QL.pos(LF, yF, 1), QL.pos(LF, yF, 2), QL.actual(LF, yF), QL.dataLen(LF, yF), yF + 20, EF - 20), !0);
        case 46:
          return 0 === EF && (null === (HF = VF.changeBlockFailEnd) || void 0 === HF || HF.call(VF), !0);
        case 48:
          return 20 === EF && (null === (NF = VF.inventoryEvent) || void 0 === NF || NF.call(VF, ML.what(LF, yF), ML.value(LF, yF), ML.pos(LF, yF, 0), ML.pos(LF, yF, 1), ML.pos(LF, yF, 2), ML.block(LF, yF)), !0);
        case 49:
          return 4 === EF && (null === (rF = VF.heldItemChanged) || void 0 === rF || rF.call(VF, wL.item(LF, yF), wL.slot(LF, yF)), !0);
        case 50:
          return 16 === EF && (null === (AF = VF.shotDamage) || void 0 === AF || AF.call(VF, aL.target(LF, yF), aL.damage(LF, yF), aL.distance(LF, yF), aL.crit(LF, yF)), !0);
        case 51:
          return !(EF < 4) && (null === (CF = VF.enchantOffer) || void 0 === CF || CF.call(VF, RL.slot(LF, yF), yF + 4, EF - 4), !0);
        case 52:
          return !(EF < 20) && (null === (JF = VF.uiEvent) || void 0 === JF || JF.call(VF, qL.what(LF, yF), qL.value(LF, yF), qL.pos(LF, yF, 0), qL.pos(LF, yF, 1), qL.pos(LF, yF, 2), qL.block(LF, yF), yF + 20, EF - 20), !0);
        case 53:
          return 12 === EF && (null === (GF = VF.entityInfoChanged) || void 0 === GF || GF.call(VF, gL.serverId(LF, yF), gL.index(LF, yF), gL.what(LF, yF)), !0);
        case 55:
          return 24 === EF && (null === (eF = VF.chunkSlot) || void 0 === eF || eF.call(VF, fL.cx(LF, yF), fL.cy(LF, yF), fL.cz(LF, yF), fL.slot(LF, yF), fL.generation(LF, yF), fL.flags(LF, yF)), !0);
        case 40:
          return 44 === EF && (null === (bF = VF.playSound) || void 0 === bF || bF.call(VF, tL.pos(LF, yF, 0), tL.pos(LF, yF, 1), tL.pos(LF, yF, 2), tL.sound(LF, yF), tL.flags(LF, yF), tL.handle(LF, yF), tL.volume(LF, yF), tL.rate(LF, yF), tL.refDist(LF, yF)), !0);
        case 41:
          return 28 === EF && (null === (vF = VF.soundPos) || void 0 === vF || vF.call(VF, XL.pos(LF, yF, 0), XL.pos(LF, yF, 1), XL.pos(LF, yF, 2), XL.handle(LF, yF)), !0);
        case 42:
          return 16 === EF && (null === (QF = VF.soundSet) || void 0 === QF || QF.call(VF, kL.handle(LF, yF), kL.volume(LF, yF), kL.rate(LF, yF), kL.refDist(LF, yF)), !0);
        case 43:
          return 12 === EF && (null === (MF = VF.soundFade) || void 0 === MF || MF.call(VF, PL.handle(LF, yF), PL.to(LF, yF), PL.ms(LF, yF), PL.flags(LF, yF)), !0);
        case 44:
          return 4 === EF && (null === (wF = VF.soundStop) || void 0 === wF || wF.call(VF, nL.handle(LF, yF)), !0);
        case 45:
          return 0 === EF && (null === (aF = VF.soundReset) || void 0 === aF || aF.call(VF), !0);
        case 56:
          return 8 === EF && (null === (RF = VF.replayFailed) || void 0 === RF || RF.call(VF, IL.reason(LF, yF), IL.code(LF, yF), IL.version(LF, yF)), !0);
        case 57:
          return !(EF < 4) && (null === (qF = VF.replayOption) || void 0 === qF || qF.call(VF, DL.key(LF, yF), DL.tag(LF, yF), yF + 4, EF - 4), !0);
        case 58:
          return 16 === EF && (null === (gF = VF.replayFilePart) || void 0 === gF || gF.call(VF, WL.save(LF, yF), WL.index(LF, yF), WL.ptr(LF, yF), WL.len(LF, yF)), !0);
        case 59:
          return 16 === EF && (null === (fF = VF.replayFileReady) || void 0 === fF || fF.call(VF, KL.save(LF, yF), KL.kind(LF, yF), KL.parts(LF, yF), KL.bytes(LF, yF)), !0);
        case 60:
          return !(EF < 4) && (null === (tF = VF.replayOpened) || void 0 === tF || tF.call(VF, cL.totalTicks(LF, yF), yF + 4, EF - 4), !0);
        case 61:
          return !(EF < 24) && (null === (XF = VF.replayUiEvent) || void 0 === XF || XF.call(VF, mL.what(LF, yF), mL.int(LF, yF), mL.x(LF, yF), mL.y(LF, yF), yF + 24, EF - 24), !0);
        case 62:
          return 8 === EF && (null === (kF = VF.recorderEvent) || void 0 === kF || kF.call(VF, hL.what(LF, yF), hL.kind(LF, yF), hL.save(LF, yF)), !0);
        default:
          return !1
      }
    }
    const Hy = {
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
    let Ny = new Uint8Array(0);

    function ry(FF) {
      return Ny.buffer !== FF.buffer && (Ny = new Uint8Array(FF.buffer)), Ny
    }

    function Ay(FF, LF, yF) {
      const EF = FF.tr(66, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint8(EF + 0, yF), !0
    }

    function Cy(FF, LF, yF) {
      const EF = FF.tr(67, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function Jy(FF, LF, yF) {
      const EF = FF.tr(68, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint8(EF + 0, yF), !0
    }

    function Gy(FF, LF, yF, EF) {
      const VF = FF.tr(69, LF, 4 + EF.length);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setUint8(VF + 0, yF), ry(UF).set(EF, UF.byteOffset + VF + 4), !0
    }

    function ey(FF, LF, yF, EF, VF) {
      const UF = FF.tr(128, LF, 4 + VF.length);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setUint8(UF + 0, yF), ZF.setUint16(UF + 2, EF, !0), ry(ZF).set(VF, ZF.byteOffset + UF + 4), !0
    }

    function by(FF, LF, yF) {
      const EF = FF.tr(131, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setInt32(EF + 0, yF, !0), !0
    }

    function vy(FF, LF, yF) {
      const EF = FF.tr(132, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function Qy(FF, LF, yF) {
      const EF = FF.tr(133, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function My(FF, LF, yF) {
      const EF = FF.tr(144, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint8(EF + 0, yF), !0
    }

    function wy(FF, LF, yF, EF, VF) {
      const UF = FF.tr(145, LF, 12);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setInt32(UF + 0, yF, !0), ZF.setInt32(UF + 4, EF, !0), ZF.setInt32(UF + 8, VF, !0), !0
    }

    function ay(FF, LF, yF, EF) {
      const VF = FF.tr(256, LF, 4 + EF.length);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setUint16(VF + 0, yF, !0), ry(UF).set(EF, UF.byteOffset + VF + 4), !0
    }

    function Ry(FF, LF, yF) {
      const EF = FF.tr(258, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint8(EF + 0, yF), !0
    }

    function qy(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
      const HF = FF.tr(320, LF, 48 + uF.length);
      if (HF < 0) return !1;
      const NF = FF.view;
      NF.setUint32(HF + 0, yF, !0), NF.setUint16(HF + 4, EF, !0), NF.setUint16(HF + 6, VF, !0), NF.setUint32(HF + 8, UF, !0);
      for (let rF = 0; rF < 3; rF++) NF.setFloat64(HF + 12 + 8 * rF, ZF[rF], !0);
      for (let rF = 0; rF < 3; rF++) NF.setFloat32(HF + 36 + 4 * rF, pF[rF], !0);
      return ry(NF).set(uF, NF.byteOffset + HF + 48), !0
    }

    function gy(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
      const HF = FF.tr(321, LF, 48 + uF.length);
      if (HF < 0) return !1;
      const NF = FF.view;
      NF.setUint32(HF + 0, yF, !0), NF.setInt32(HF + 4, EF, !0), NF.setUint16(HF + 8, VF, !0), NF.setUint16(HF + 10, UF, !0);
      for (let rF = 0; rF < 3; rF++) NF.setFloat64(HF + 12 + 8 * rF, ZF[rF], !0);
      for (let rF = 0; rF < 3; rF++) NF.setFloat32(HF + 36 + 4 * rF, pF[rF], !0);
      return ry(NF).set(uF, NF.byteOffset + HF + 48), !0
    }

    function fy(FF, LF, yF, EF, VF, UF, ZF) {
      const pF = FF.tr(322, LF, 44 + ZF.length);
      if (pF < 0) return !1;
      const uF = FF.view;
      uF.setUint32(pF + 0, yF, !0), uF.setUint32(pF + 4, EF, !0);
      for (let HF = 0; HF < 3; HF++) uF.setFloat64(pF + 8 + 8 * HF, VF[HF], !0);
      for (let HF = 0; HF < 3; HF++) uF.setFloat32(pF + 32 + 4 * HF, UF[HF], !0);
      return ry(uF).set(ZF, uF.byteOffset + pF + 44), !0
    }

    function ty(FF, LF, yF) {
      const EF = FF.tr(323, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function Xy(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.tr(324, LF, 32 + UF.length);
      if (ZF < 0) return !1;
      const pF = FF.view;
      pF.setUint32(ZF + 0, yF, !0), pF.setUint32(ZF + 4, EF, !0);
      for (let uF = 0; uF < 3; uF++) pF.setFloat64(ZF + 8 + 8 * uF, VF[uF], !0);
      return ry(pF).set(UF, pF.byteOffset + ZF + 32), !0
    }

    function ky(FF, LF) {
      return !(FF.tr(325, LF, 0) < 0)
    }

    function Py(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.tr(384, LF, 16);
      if (ZF < 0) return !1;
      const pF = FF.view;
      return pF.setUint32(ZF + 0, yF, !0), pF.setUint32(ZF + 4, EF, !0), pF.setFloat32(ZF + 8, VF, !0), pF.setFloat32(ZF + 12, UF, !0), !0
    }

    function ny(FF, LF, yF, EF, VF, UF, ZF) {
      const pF = FF.tr(385, LF, 36 + ZF.length);
      if (pF < 0) return !1;
      const uF = FF.view;
      uF.setUint32(pF + 0, yF, !0), uF.setUint32(pF + 4, EF, !0);
      for (let HF = 0; HF < 3; HF++) uF.setFloat64(pF + 8 + 8 * HF, VF[HF], !0);
      return uF.setUint32(pF + 32, UF, !0), ry(uF).set(ZF, uF.byteOffset + pF + 36), !0
    }

    function Iy(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
      const HF = FF.tr(386, LF, 56 + uF.length);
      if (HF < 0) return !1;
      const NF = FF.view;
      NF.setUint32(HF + 0, yF, !0), NF.setUint8(HF + 4, EF);
      for (let rF = 0; rF < 4; rF++) NF.setFloat32(HF + 8 + 4 * rF, VF[rF], !0);
      for (let rF = 0; rF < 3; rF++) NF.setFloat64(HF + 24 + 8 * rF, UF[rF], !0);
      return NF.setUint32(HF + 48, ZF, !0), NF.setUint32(HF + 52, pF, !0), ry(NF).set(uF, NF.byteOffset + HF + 56), !0
    }

    function Dy(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
      const HF = FF.tr(387, LF, 56);
      if (HF < 0) return !1;
      const NF = FF.view;
      NF.setUint32(HF + 0, yF, !0), NF.setUint16(HF + 4, EF, !0), NF.setUint8(HF + 6, VF);
      for (let rF = 0; rF < 3; rF++) NF.setFloat64(HF + 8 + 8 * rF, UF[rF], !0);
      for (let rF = 0; rF < 2; rF++) NF.setFloat32(HF + 32 + 4 * rF, ZF[rF], !0);
      NF.setFloat32(HF + 40, pF, !0);
      for (let rF = 0; rF < 3; rF++) NF.setFloat32(HF + 44 + 4 * rF, uF[rF], !0);
      return !0
    }

    function Wy(FF, LF, yF) {
      const EF = FF.tr(388, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function Ky(FF, LF, yF, EF) {
      const VF = FF.tr(389, LF, 8);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setInt32(VF + 0, yF, !0), UF.setFloat32(VF + 4, EF, !0), !0
    }

    function cy(FF, LF, yF, EF) {
      const VF = FF.tr(390, LF, 8);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setInt32(VF + 0, yF, !0), UF.setFloat32(VF + 4, EF, !0), !0
    }

    function my(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.tr(391, LF, 12);
      if (ZF < 0) return !1;
      const pF = FF.view;
      return pF.setFloat32(ZF + 0, yF, !0), pF.setFloat32(ZF + 4, EF, !0), pF.setUint8(ZF + 8, VF), pF.setUint8(ZF + 9, UF), !0
    }

    function hy(FF, LF, yF) {
      const EF = FF.tr(392, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function zy(FF, LF, yF, EF, VF) {
      const UF = FF.tr(393, LF, 12);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setUint32(UF + 0, yF, !0), ZF.setUint16(UF + 4, EF, !0), ZF.setFloat32(UF + 8, VF, !0), !0
    }

    function By(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF) {
      const CF = FF.tr(394, LF, 60 + AF.length);
      if (CF < 0) return !1;
      const JF = FF.view;
      JF.setUint32(CF + 0, yF, !0), JF.setUint16(CF + 4, EF, !0), JF.setUint8(CF + 6, VF), JF.setUint8(CF + 7, UF);
      for (let GF = 0; GF < 3; GF++) JF.setFloat64(CF + 8 + 8 * GF, ZF[GF], !0);
      JF.setFloat32(CF + 32, pF, !0), JF.setInt32(CF + 36, uF, !0);
      for (let GF = 0; GF < 3; GF++) JF.setFloat32(CF + 40 + 4 * GF, HF[GF], !0);
      return JF.setFloat32(CF + 52, NF, !0), JF.setFloat32(CF + 56, rF, !0), ry(JF).set(AF, JF.byteOffset + CF + 60), !0
    }

    function oy(FF, LF, yF) {
      const EF = FF.tr(398, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setUint32(EF + 0, yF, !0), !0
    }

    function sy(FF, LF, yF, EF, VF) {
      const UF = FF.tr(399, LF, 12);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setUint32(UF + 0, yF, !0), ZF.setUint32(UF + 4, EF, !0), ZF.setFloat32(UF + 8, VF, !0), !0
    }

    function Sy(FF, LF, yF) {
      const EF = FF.tr(400, LF, 128);
      if (EF < 0) return !1;
      const VF = FF.view;
      for (let UF = 0; UF < 32; UF++) VF.setFloat32(EF + 0 + 4 * UF, yF[UF], !0);
      return !0
    }

    function ly(FF, LF, yF) {
      const EF = FF.tr(448, LF, 4);
      if (EF < 0) return !1;
      return FF.view.setFloat32(EF + 0, yF, !0), !0
    }

    function Oy(FF, LF, yF, EF) {
      const VF = FF.tr(450, LF, 12);
      if (VF < 0) return !1;
      const UF = FF.view;
      for (let ZF = 0; ZF < 2; ZF++) UF.setFloat32(VF + 0 + 4 * ZF, yF[ZF], !0);
      return UF.setUint8(VF + 8, EF), !0
    }

    function jy(FF, LF, yF, EF) {
      const VF = FF.tr(452, LF, 8);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setFloat32(VF + 0, yF, !0), UF.setUint8(VF + 4, EF), !0
    }

    function Yy(FF, LF, yF, EF, VF) {
      const UF = FF.tr(454, LF, 4);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setUint8(UF + 0, yF), ZF.setUint8(UF + 1, EF), ZF.setUint8(UF + 2, VF), !0
    }

    function xy(FF, LF, yF, EF) {
      const VF = FF.tr(455, LF, 40);
      if (VF < 0) return !1;
      const UF = FF.view;
      for (let ZF = 0; ZF < 9; ZF++) UF.setInt32(VF + 0 + 4 * ZF, yF[ZF], !0);
      return UF.setUint32(VF + 36, EF, !0), !0
    }

    function Ty(FF, LF, yF, EF) {
      const VF = FF.tr(456, LF, 8);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setFloat32(VF + 0, yF, !0), UF.setUint8(VF + 4, EF), !0
    }

    function iy(FF, LF, yF, EF, VF) {
      const UF = FF.tr(457, LF, 16);
      if (UF < 0) return !1;
      const ZF = FF.view;
      for (let pF = 0; pF < 3; pF++) ZF.setInt32(UF + 0 + 4 * pF, yF[pF], !0);
      for (let pF = 0; pF < 3; pF++) ZF.setInt8(UF + 12 + 1 * pF, EF[pF]);
      return ZF.setUint8(UF + 15, VF), !0
    }

    function dy(FF, LF, yF, EF) {
      const VF = FF.tr(458, LF, 16);
      if (VF < 0) return !1;
      const UF = FF.view;
      for (let ZF = 0; ZF < 3; ZF++) UF.setFloat32(VF + 0 + 4 * ZF, yF[ZF], !0);
      return UF.setFloat32(VF + 12, EF, !0), !0
    }

    function FE(FF, LF, yF, EF, VF) {
      const UF = FF.tr(459, LF, 12);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setInt32(UF + 0, yF, !0), ZF.setUint32(UF + 4, EF, !0), ZF.setUint8(UF + 8, VF), !0
    }

    function LE(FF, LF, yF, EF) {
      const VF = FF.tr(530, LF, 4 + EF.length);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setUint8(VF + 0, yF), ry(UF).set(EF, UF.byteOffset + VF + 4), !0
    }

    function yE(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.tr(531, LF, 12 + UF.length);
      if (ZF < 0) return !1;
      const pF = FF.view;
      return pF.setFloat32(ZF + 0, yF, !0), pF.setFloat32(ZF + 4, EF, !0), pF.setUint32(ZF + 8, VF, !0), ry(pF).set(UF, pF.byteOffset + ZF + 12), !0
    }

    function EE(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.tr(532, LF, 12 + UF.length);
      if (ZF < 0) return !1;
      const pF = FF.view;
      return pF.setInt32(ZF + 0, yF, !0), pF.setInt32(ZF + 4, EF, !0), pF.setUint32(ZF + 8, VF, !0), ry(pF).set(UF, pF.byteOffset + ZF + 12), !0
    }

    function VE(FF, LF, yF, EF, VF) {
      const UF = FF.tr(533, LF, 8 + VF.length);
      if (UF < 0) return !1;
      const ZF = FF.view;
      return ZF.setInt32(UF + 0, yF, !0), ZF.setInt32(UF + 4, EF, !0), ry(ZF).set(VF, ZF.byteOffset + UF + 8), !0
    }

    function UE(FF, LF) {
      return !(FF.tr(576, LF, 0) < 0)
    }

    function ZE(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.tr(577, LF, 36 + UF.length);
      if (ZF < 0) return !1;
      const pF = FF.view;
      pF.setUint8(ZF + 0, yF);
      for (let uF = 0; uF < 16; uF++) pF.setUint8(ZF + 4 + 1 * uF, EF[uF]);
      for (let uF = 0; uF < 16; uF++) pF.setUint8(ZF + 20 + 1 * uF, VF[uF]);
      return ry(pF).set(UF, pF.byteOffset + ZF + 36), !0
    }

    function pE(FF, LF, yF, EF) {
      const VF = FF.tr(578, LF, 4 + EF.length);
      if (VF < 0) return !1;
      const UF = FF.view;
      return UF.setUint8(VF + 0, yF), ry(UF).set(EF, UF.byteOffset + VF + 4), !0
    }

    function uE(FF, LF, yF, EF, VF, UF, ZF, pF) {
      const uF = FF.tr(579, LF, 36);
      if (uF < 0) return !1;
      const HF = FF.view;
      return HF.setFloat64(uF + 0, yF, !0), HF.setFloat64(uF + 8, EF, !0), HF.setFloat64(uF + 16, VF, !0), HF.setFloat64(uF + 24, UF, !0), HF.setUint16(uF + 32, ZF, !0), HF.setUint8(uF + 34, pF), !0
    }
    class HE {
      constructor(FF, LF) {
        this.core = FF, this.afterCall = LF
      }
      canModify(FF, LF, yF) {
        const EF = this.core.x_(FF, LF, yF);
        return this.afterCall(), EF
      }
      terrainBlocked(FF, LF, yF, EF, VF) {
        const UF = this.core.FLF(FF, LF, yF, EF, VF);
        return this.afterCall(), UF
      }
      eA(FF, LF, yF, EF) {
        const VF = this.core.kFF(FF, LF, yF, EF);
        return this.afterCall(), VF
      }
      blockData(FF, LF, yF) {
        const EF = this.core.S_(FF, LF, yF);
        return this.afterCall(), EF
      }
      cameraSweep(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = this.core.Y_(FF, LF, yF, EF, VF, UF, ZF);
        return this.afterCall(), pF
      }
      hasServerTarget(FF) {
        const LF = this.core.o5(FF);
        return this.afterCall(), LF
      }
      entityInteractable(FF) {
        const LF = this.core.J9(FF);
        return this.afterCall(), LF
      }
      entityCrouching(FF) {
        const LF = this.core.O4(FF);
        return this.afterCall(), LF
      }
      entityDrawn(FF) {
        const LF = this.core.W8(FF);
        return this.afterCall(), LF
      }
      predictServerPosition(FF, LF, yF, EF) {
        const VF = this.core.CFF(FF, LF, yF, EF);
        return this.afterCall(), VF
      }
      setOtherEntitySetting(FF, LF, yF) {
        const EF = this.core.KFF(FF, LF, yF);
        return this.afterCall(), EF
      }
      entityInfoBatch(FF) {
        const LF = this.core.K8(FF);
        return this.afterCall(), LF
      }
      entityName(FF) {
        const LF = this.core.G9(FF);
        return this.afterCall(), LF
      }
      hasEffect(FF, LF) {
        const yF = this.core.B5(FF, LF);
        return this.afterCall(), yF
      }
      scratchPtr() {
        const FF = this.core.gFF();
        return this.afterCall(), FF
      }
      invSwap(FF, LF) {
        const yF = this.core.EFF(FF, LF);
        return this.afterCall(), yF
      }
      invMove(FF, LF, yF) {
        const EF = this.core.B3(FF, LF, yF);
        return this.afterCall(), EF
      }
      invQuickMove(FF, LF, yF, EF) {
        const VF = this.core.H0(FF, LF, yF, EF);
        return this.afterCall(), VF
      }
      invRemove(FF, LF, yF) {
        const EF = this.core.yFF(FF, LF, yF);
        return this.afterCall(), EF
      }
      invEnchant(FF, LF, yF, EF, VF) {
        const UF = this.core.K3(FF, LF, yF, EF, VF);
        return this.afterCall(), UF
      }
      craft(FF, LF, yF) {
        const EF = this.core.craft(FF, LF, yF);
        return this.afterCall(), EF
      }
      salvage(FF, LF, yF) {
        const EF = this.core.salvage(FF, LF, yF);
        return this.afterCall(), EF
      }
      selectSlot(FF) {
        const LF = this.core.fFF(FF);
        return this.afterCall(), LF
      }
      closeChest() {
        const FF = this.core.T_();
        return this.afterCall(), FF
      }
      itemAttributesBatch(FF) {
        const LF = this.core.VFF(FF);
        return this.afterCall(), LF
      }
      itemNames() {
        const FF = this.core.dD();
        return this.afterCall(), FF
      }
      blockProps() {
        const FF = this.core.j_();
        return this.afterCall(), FF
      }
      itemProps() {
        const FF = this.core.UFF();
        return this.afterCall(), FF
      }
      salvageRecipe(FF) {
        const LF = this.core.qFF(FF);
        return this.afterCall(), LF
      }
      craftingView(FF, LF, yF) {
        const EF = this.core.w6(FF, LF, yF);
        return this.afterCall(), EF
      }
      directorView() {
        const FF = this.core.W4();
        return this.afterCall(), FF
      }
      directorDefaultPose() {
        const FF = this.core.I6();
        return this.afterCall(), FF
      }
      directorEntity(FF) {
        const LF = this.core.q4(FF);
        return this.afterCall(), LF
      }
      directorPose(FF, LF, yF, EF, VF, UF) {
        const ZF = this.core.f4(FF, LF, yF, EF, VF, UF);
        return this.afterCall(), ZF
      }
      passTimings(FF) {
        const LF = this.core.HFF(FF);
        return this.afterCall(), LF
      }
      drawCensus() {
        const FF = this.core.o4();
        return this.afterCall(), FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);