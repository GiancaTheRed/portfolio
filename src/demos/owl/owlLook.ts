// =====================================================================
// OWL GAZE: head and eyes follow a point (the cursor).
// How it works:
// - the "forward" direction of the face comes from the position of the eyes (independent of the model axes)
// - the head does part of the rotation (headShare), the eyes the rest, both within limits
// - movement is damped exponentially (independent of the frame rate)
// - it runs AFTER the animation (mixer.update): it adds to Idle and Flap without accumulating errors
// =====================================================================
import { MathUtils, Plane, Quaternion, Raycaster, Vector2, Vector3, type Bone, type Camera, type Object3D } from 'three';

const _q = new Quaternion();
const _qp = new Quaternion();
const _v = new Vector3();
const _v2 = new Vector3();

type Options = {
  headMaxYaw: number; // degrees, maximum horizontal rotation of the head
  headMaxPitchUp: number; // degrees, head up
  headMaxPitchDown: number; // degrees, head down (beyond ~15° the beak touches the chest)
  headShare: number; // share of the gaze done by the head (the eyes do the rest)
  eyeMaxAngle: number; // degrees, maximum rotation of the eyes
  headSpeed: number; // follow speed of the head
  eyeSpeed: number; // follow speed of the eyes
};

// Limits checked in Blender: the head turns up to 120° without breaking the model;
// 110° here, so when the owl is facing away it turns (almost) back to look at you, like a real one.
const DEFAULTS: Options = {
  headMaxYaw: 110,
  headMaxPitchUp: 25,
  headMaxPitchDown: 15,
  headShare: 0.65,
  eyeMaxAngle: 25,
  headSpeed: 6,
  eyeSpeed: 20,
};

export class OwlLook {
  readonly head: Object3D;
  private opts: Options;
  private root: Object3D;
  private eyeL: Object3D;
  private eyeR: Object3D;
  private fwdInHead: Vector3;
  private upInHead: Vector3;
  private ang = { head: new Vector2(), L: new Vector2(), R: new Vector2() };
  private base = new Map<Object3D, Quaternion>();
  private last = new Map<Object3D, Quaternion>();

  constructor(root: Object3D, opts: Partial<Options> = {}) {
    this.opts = { ...DEFAULTS, ...opts };
    this.root = root;
    const find = (name: string) => {
      const bone = root.getObjectByName(name);
      if (!bone) throw new Error(`OwlLook: bone "${name}" not found`);
      return bone as Bone;
    };
    this.head = find('Head');
    this.eyeL = find('Eye_L');
    this.eyeR = find('Eye_R');

    // "forward" = from the head to the midpoint of the eyes, horizontally; "up" = up of the root
    root.updateWorldMatrix(true, true);
    const up = new Vector3(0, 1, 0).applyQuaternion(root.getWorldQuaternion(new Quaternion()));
    const hp = this.head.getWorldPosition(new Vector3());
    const mid = this.eyeL.getWorldPosition(new Vector3()).add(this.eyeR.getWorldPosition(new Vector3())).multiplyScalar(0.5);
    const f = mid.sub(hp);
    f.addScaledVector(up, -f.dot(up)).normalize();
    const hq = this.head.getWorldQuaternion(new Quaternion()).invert();
    this.fwdInHead = f.applyQuaternion(hq);
    this.upInHead = up.clone().applyQuaternion(hq);
    for (const b of [this.head, this.eyeL, this.eyeR]) {
      this.base.set(b, b.quaternion.clone());
      this.last.set(b, b.quaternion.clone());
    }
  }

  // If the animation did not write the bone in this frame, start from the base pose (no accumulation)
  private restore(b: Object3D) {
    if (!b.quaternion.equals(this.last.get(b)!)) this.base.set(b, b.quaternion.clone());
    b.quaternion.copy(this.base.get(b)!);
  }

  // Direction → (yaw, pitch) in degrees, relative to the forward/up axes
  private static yawPitch(dir: Vector3, fwd: Vector3, up: Vector3) {
    const right = _v2.crossVectors(up, fwd);
    const x = dir.dot(right);
    const y = dir.dot(up);
    const z = dir.dot(fwd);
    return new Vector2(Math.atan2(x, z), Math.atan2(y, Math.hypot(x, z))).multiplyScalar(MathUtils.RAD2DEG);
  }

  // (yaw, pitch) → rotation
  private static rot(a: Vector2, fwd: Vector3, up: Vector3) {
    const right = new Vector3().crossVectors(up, fwd).normalize();
    const qy = new Quaternion().setFromAxisAngle(up, a.x * MathUtils.DEG2RAD);
    const qx = new Quaternion().setFromAxisAngle(right, -a.y * MathUtils.DEG2RAD);
    return qy.multiply(qx);
  }

  // Applies to a bone a rotation expressed in world space
  private static applyWorld(bone: Object3D, qWorld: Quaternion) {
    bone.parent!.getWorldQuaternion(_qp);
    bone.getWorldQuaternion(_q);
    _q.premultiply(qWorld);
    bone.quaternion.copy(_qp.invert().multiply(_q));
    bone.updateWorldMatrix(false, true);
  }

  // Call on every frame, after mixer.update(dt). target = point in the world, or null (looks straight)
  update(dt: number, target: Vector3 | null) {
    const { head, eyeL, eyeR, opts } = this;
    for (const b of [head, eyeL, eyeR]) this.restore(b);
    this.root.updateWorldMatrix(true, true);

    const hq = head.getWorldQuaternion(new Quaternion());
    const fwd = this.fwdInHead.clone().applyQuaternion(hq);
    const up = this.upInHead.clone().applyQuaternion(hq);
    const hp = head.getWorldPosition(new Vector3());

    // Head: a share of the gaze, within the limits
    const want = new Vector2();
    if (target) {
      const t = OwlLook.yawPitch(_v.copy(target).sub(hp).normalize(), fwd, up);
      // Target almost behind (beyond ±150°): stay on the side the head is already turned to,
      // otherwise passing through 180° it would jump from one shoulder to the other
      if (Math.abs(t.x) > 150 && Math.sign(t.x) !== Math.sign(this.ang.head.x) && this.ang.head.x !== 0) {
        t.x -= Math.sign(t.x) * 360;
      }
      want.set(
        MathUtils.clamp(t.x * opts.headShare, -opts.headMaxYaw, opts.headMaxYaw),
        MathUtils.clamp(t.y * opts.headShare, -opts.headMaxPitchDown, opts.headMaxPitchUp),
      );
    }
    this.ang.head.lerp(want, 1 - Math.exp(-opts.headSpeed * dt));
    const qh = OwlLook.rot(this.ang.head, fwd, up);
    OwlLook.applyWorld(head, qh);

    // Eyes: the rest, each one towards the point from its own position
    fwd.applyQuaternion(qh);
    up.applyQuaternion(qh);
    const ke = 1 - Math.exp(-opts.eyeSpeed * dt);
    for (const [eye, key] of [
      [eyeL, 'L'],
      [eyeR, 'R'],
    ] as const) {
      const wantE = new Vector2();
      if (target) {
        const ep = eye.getWorldPosition(new Vector3());
        wantE.copy(OwlLook.yawPitch(_v.copy(target).sub(ep).normalize(), fwd, up));
        if (wantE.length() > opts.eyeMaxAngle) wantE.setLength(opts.eyeMaxAngle);
      }
      this.ang[key].lerp(wantE, ke);
      OwlLook.applyWorld(eye, OwlLook.rot(this.ang[key], fwd, up));
    }
    for (const b of [head, eyeL, eyeR]) this.last.get(b)!.copy(b.quaternion);
  }
}

// Point being looked at: where the cursor ray meets a plane in front of the owl,
// moved by `depth` towards the camera (so the gaze "comes out" of the screen)
const _ray = new Raycaster();
const _plane = new Plane();
export function pointerTarget(camera: Camera, ndc: Vector2, head: Object3D, depth = 0.6) {
  _ray.setFromCamera(ndc, camera);
  const hp = head.getWorldPosition(new Vector3());
  const toCam = camera.position.clone().sub(hp).normalize();
  const n = camera.getWorldDirection(new Vector3()).negate();
  _plane.setFromNormalAndCoplanarPoint(n, hp.addScaledVector(toCam, depth));
  return _ray.ray.intersectPlane(_plane, new Vector3());
}
