export const OIL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

export const OIL_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uResolution;
  varying vec2  vUv;

  // ── Value noise ───────────────────────────────────────────────
  float hash(vec2 p) {
    p = fract(p * vec2(443.897, 441.423));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    // Quintic smoothstep for maximum smoothness
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(
      mix(hash(i),               hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // ── Domain-rotated fBm ────────────────────────────────────────
  float fbm(vec2 p) {
    float v   = 0.0;
    float amp = 0.5;
    // Rotation matrix adds variety across octaves
    mat2 rot  = mat2( 1.6,  1.2,
                     -1.2,  1.6);
    for (int i = 0; i < 7; i++) {
      v   += amp * vnoise(p);
      p    = rot * p;
      amp *= 0.5;
    }
    return v;
  }

  // ── Multi-pass domain-warped oil surface ──────────────────────
  float oilHeight(vec2 p, float t) {
    vec2 q = vec2(
      fbm(p                            + t * 0.07),
      fbm(p + vec2(5.2, 1.3)           - t * 0.05)
    );
    vec2 r = vec2(
      fbm(p + 1.6 * q + vec2(1.7, 9.2) + t * 0.04),
      fbm(p + 1.6 * q + vec2(8.3, 2.8) - t * 0.04)
    );
    return fbm(p + 2.2 * r - t * 0.025);
  }

  void main() {
    vec2 uv = vUv;

    // Aspect-correct coordinates
    float ar = uResolution.x / uResolution.y;
    vec2 asp = vec2(uv.x * ar, uv.y);

    float t = uTime * 0.045; // Very slow — viscous crude oil

    // ── Surface evaluation ──────────────────────────────────────
    vec2  p  = asp * 1.7;
    float h  = oilHeight(p, t);

    // Finite-difference normals
    float e  = 0.0025;
    float hx = oilHeight(p + vec2(e, 0.0), t);
    float hy = oilHeight(p + vec2(0.0, e), t);
    vec3  N  = normalize(vec3(h - hx, h - hy, 0.022));

    // ── View / light setup ──────────────────────────────────────
    vec3 V  = normalize(vec3((uv - 0.5) * vec2(ar, 1.0) * 0.25, 1.0));

    // Warm industrial overhead light (upper-right, gold-amber)
    vec3 L1 = normalize(vec3( 0.55, 0.28, 0.79));
    // Cool atmospheric fill (upper-left, blue-steel)
    vec3 L2 = normalize(vec3(-0.40, 0.20, 0.90));
    // Faint amber horizon (distant refinery glow)
    vec3 L3 = normalize(vec3( 0.02, 0.06, 1.00));

    // ── Fresnel — crude oil is highly reflective at grazing ─────
    float NdotV  = max(dot(N, V), 0.0);
    float fresnel = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);

    // ── Specular ────────────────────────────────────────────────
    float spec1 = pow(max(dot(reflect(-L1, N), V), 0.0), 384.0);
    float spec2 = pow(max(dot(reflect(-L2, N), V), 0.0), 192.0);
    float spec3 = pow(max(dot(reflect(-L3, N), V), 0.0),  48.0);

    // ── Base oil color ──────────────────────────────────────────
    // Nearly black with the barest hint of petroleum blue-green depth
    vec3 cDeep  = vec3(0.006, 0.007, 0.010);
    vec3 cSurf  = vec3(0.013, 0.015, 0.020);
    vec3 cSheen = vec3(0.022, 0.022, 0.030);
    vec3 base   = mix(cDeep, mix(cSurf, cSheen, h * 0.35), h * 0.55 + 0.08);

    // ── Thin-film iridescence (oil slick) ───────────────────────
    // Very subtle; biased toward gold/amber — never neon
    float film = h * 8.0 + t * 0.6 + uv.x * 1.8 + uv.y * 0.9;
    vec3  irid = vec3(
      sin(film * 1.00)       * 0.5 + 0.5,
      sin(film * 1.30 + 1.0) * 0.5 + 0.5,
      sin(film * 1.70 + 2.1) * 0.5 + 0.5
    );
    // Crush toward petroleum amber (not rainbow)
    irid = mix(irid, vec3(0.85, 0.70, 0.28), 0.75);
    irid *= 0.038 * fresnel;

    // ── Specular colors ─────────────────────────────────────────
    vec3 sGold  = vec3(0.95, 0.78, 0.38) * spec1 * 0.09;
    vec3 sBlue  = vec3(0.22, 0.38, 0.72) * spec2 * 0.045;
    vec3 sAmber = vec3(0.80, 0.52, 0.18) * spec3 * 0.018;

    // ── Compose ─────────────────────────────────────────────────
    vec3 color = base + irid + sGold + sBlue + sAmber;

    // Depth darkening toward the top (oil horizon reads deeper)
    color *= (0.82 + 0.18 * uv.y);

    // Faint warm glow near the "horizon" mid-screen
    float hGlow = exp(-abs(uv.y - 0.38) * 9.0) * 0.010;
    color += vec3(0.35, 0.18, 0.04) * hGlow;

    // ── Vignette ────────────────────────────────────────────────
    vec2  vig  = uv * 2.0 - 1.0;
    float v    = 1.0 - dot(vig * vec2(0.62, 0.88), vig * vec2(0.62, 0.88));
    v          = pow(clamp(v, 0.0, 1.0), 0.32);
    color     *= 0.18 + 0.82 * v;

    gl_FragColor = vec4(color, 1.0);
  }
`
