import { useEffect, useRef } from "react";

/* ─── Assets & Slide Data ─────────────────────────────────── */
const SRC = {
  rose: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_421649b1-a9ad-4cfa-a2c7-94474fb7b47e.png&w=1100&q=85",
  tulip:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_c542117f-f914-430e-9d66-11600656d5b5.png&w=1100&q=85",
  daisy:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_1c513949-f2c8-4fa0-9a41-434263dfff57.png&w=1100&q=85",
  lavender:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064050_33fee120-0ace-4779-87b0-54b09fe7222e.png&w=1100&q=85",
  sunflower:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064053_f629d2e0-9eb5-4076-8485-8118281f1414.png&w=1100&q=85",
  bluebell:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064052_72fc4098-edd5-480d-a1ca-a060ea8e29c0.png&w=1100&q=85",
  petals:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_54b177d1-366b-41a8-ba7b-2d6ddfffe44f.png&w=1600&q=85",
  big: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_f03bcdcf-77ec-44fe-b959-6f65a074b8d6.png&w=1600&q=85",
  knit: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_59d0524d-6ae6-4775-b419-e06b74199218.png&w=512&q=85",
};

const CREAM = "#fff3e6";
const INK = "#4a2f3a";
const PAPER = "#f3e6cf";

const SLIDES = [
  {
    id: "rose",
    bg: "#a63c51",
    dark: 1,
    yarn: "#c02a4e",
    cells: [0, 1, 2, 3],
    tie: [0.492, 0.69],
    word: "Roses",
    label: "CROCHET ROSES",
    head: ["MADE", "TO BE", "kept."],
    line: "A bouquet that never needs water.",
    made: "Nine roses in cotton yarn",
  },
  {
    id: "tulip",
    bg: "#f7d3d2",
    yarn: "#ec8fa4",
    cells: [4, 5, 4, 2],
    tie: [0.508, 0.685],
    word: "Tulips",
    label: "CROCHET TULIPS",
    head: ["SPRING", "ALL", "year."],
    line: "Soft stems that open every day.",
    made: "Five tulips in cotton yarn",
  },
  {
    id: "daisy",
    bg: "#f3e6cf",
    yarn: "#aebb90",
    cells: [6, 7, 6, 7],
    tie: [0.484, 0.69],
    word: "Daisies",
    label: "CROCHET DAISIES",
    head: ["SUNDAY", "IN A", "stitch."],
    line: "Five daisies for slow mornings.",
    made: "Five daisies in cotton yarn",
  },
  {
    id: "lavender",
    bg: "#7568a2",
    dark: 1,
    rays: 1,
    yarn: "#c4aef0",
    cells: [8, 9, 8, 9],
    tie: [0.497, 0.705],
    word: "Lavender",
    label: "CROCHET LAVENDER",
    head: ["A CALM", "TO", "hold."],
    line: "A quiet violet, worked by hand.",
    made: "Tall stems in cotton yarn",
  },
  {
    id: "sunflower",
    bg: "#f0d9a0",
    yarn: "#e3a433",
    cells: [10, 10, 10, 10],
    tie: [0.507, 0.695],
    word: "Sunny",
    label: "CROCHET SUNFLOWERS",
    head: ["LIGHT", "ALL", "winter."],
    line: "Three suns for a north window.",
    made: "Three blooms in cotton yarn",
  },
  {
    id: "bluebell",
    bg: "#c5cfea",
    yarn: "#6a92e0",
    cells: [11, 11, 11, 11],
    tie: [0.43, 0.69],
    word: "Bluebells",
    label: "CROCHET BLUEBELLS",
    head: ["A WOOD", "IN", "blue."],
    line: "Small bells from a shaded path.",
    made: "Eight bells in cotton yarn",
  },
];

const REST = [
  [0.111, 0.222, 58],
  [0.247, 0.548, 62],
  [0.826, 0.522, 64],
  [0.702, 0.845, 60],
  [0.915, 0.735, 44],
];

const FIN = [
  {
    i: 4,
    x: 152,
    b: 793,
    ih: 408,
    from: [-1, 0],
    at: [0.25, 0.5],
    t: [-0.34, 0],
  },
  {
    i: 5,
    x: 1262,
    b: 795,
    ih: 404,
    from: [1, 0],
    at: [0.61, 0.86],
    t: [0.34, 0],
  },
  {
    i: 3,
    x: 553,
    b: 793,
    ih: 466,
    from: [0, -1],
    at: [0.37, 0.62],
    t: [0, -0.32],
  },
  {
    i: 1,
    x: 357,
    b: 793,
    ih: 392,
    from: [-1, 0],
    at: [0.13, 0.38],
    t: [-0.16, 0],
  },
  {
    i: 2,
    x: 1040,
    b: 795,
    ih: 404,
    from: [1, 0],
    at: [0.49, 0.74],
    t: [0.18, 0],
  },
  { i: 0, x: 792, b: 812, ih: 541, at: [-0.03, 0.24] },
];

const TALLPOS = {
  4: [0.17, 0.655, 250],
  3: [0.5, 0.62, 270],
  5: [0.82, 0.655, 250],
  1: [0.2, 0.89, 250],
  2: [0.81, 0.89, 250],
  0: [0.5, 0.91, 330],
};

const FREST = [
  [0.6, 0.055, 0],
  [0.683, 0.19, 3],
  [0.925, 0.325, 5],
  [0.04, 0.395, 4],
  [0.322, 0.925, 1],
  [0.487, 0.275, 2],
  [0.83, 0.12, 0],
];

/* ─── Maths ───────────────────────────────────────────────── */
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const io = (t) => t * t * (3 - 2 * t);
const outCubic = (t) => 1 - (1 - t) ** 3;
const glide = (t) => 1 - (1 - t ** 1.6) ** 3;
const outQuint = (t) => 1 - (1 - t) ** 5;
const inQuad = (t) => t * t;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255);
const mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
const css = (c) => "rgb(" + c.map((v) => Math.round(v * 255)).join(",") + ")";
const rng = (s) => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const spin = (r, t, sp = 1) => ({
  rx: r[0] * 6.28 + t * (r[3] - 0.5) * 1.1 * sp,
  ry: r[1] * 6.28 + t * (r[4] - 0.5) * 1.3 * sp,
  rz: r[2] * 6.28 + t * (r[5] - 0.5) * 0.8 * sp,
});
const seeds = (seed, n) => {
  const f = rng(seed);
  const o = [];
  for (let i = 0; i < n; i++) o.push(Array.from({ length: 12 }, f));
  return o;
};

/* ─── WebGL2 Shaders ──────────────────────────────────────── */
const HEAD = "#version 300 es\nprecision highp float;\n";
const BLUR = `
vec4 tap(sampler2D t, vec2 uv, float r, vec2 lo, vec2 hi){
  if(r<.0015) return texture(t,uv);
  float lod=log2(max(1.,r*float(textureSize(t,0).x)*.42)); vec4 s=vec4(0.);
  for(int i=0;i<16;i++){float a=float(i)*2.39996; float q=sqrt((float(i)+.5)/16.); s+=textureLod(t,clamp(uv+r*q*vec2(cos(a),sin(a)),lo,hi),lod);}
  return s/16.;
}
vec4 clean(vec4 c){float a=max(0.,(c.a-.05)/.95); return vec4(c.rgb*(c.a>.001?a/c.a:0.),a);}`;
const FULL =
  HEAD +
  `out vec2 p;void main(){vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1);p=vec2(v.x,1.-v.y);gl_Position=vec4(v*2.-1.,0.,1.);}`;
const PROG = {
  bg: [
    FULL,
    HEAD +
      `in vec2 p;out vec4 o;uniform vec2 res;uniform vec3 a,b;uniform vec4 wipe;uniform float rays,rayA,vig,wide;
  float ray(vec2 d,float w){float an=atan(d.y,d.x)+w;float r=pow(.5+.5*sin(an*16.),5.);return r*smoothstep(.02,.22,length(d))*smoothstep(1.1,.2,length(d));}
  void main(){vec2 q=p*res;float d=distance(q,wipe.xy);vec3 c=a;
    vec3 rim=mix(a,b,.55);
    if(wipe.z>0.){c=mix(c,rim,smoothstep(1.,-1.,d-wipe.z-wipe.w));c=mix(c,b,smoothstep(1.,-1.,d-wipe.z));}
    vec2 e=(p-vec2(.5,.42))*vec2(res.x/res.y,1.);
    float g=length(e*vec2(wide,1.));
    c*=1.+vig*(.03-.14*smoothstep(.25,1.05,g));
    c+=rays*ray(e,rayA)*.13;
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
    o=vec4(c+(n-.5)/255.,1.);}`,
  ],
  spr: [
    HEAD +
      `uniform vec2 res,pos,size;uniform float rot;uniform vec4 uvr;out vec2 uv;void main(){vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1);uv=uvr.xy+uvr.zw*v;vec2 q=(v-.5)*size;float c=cos(rot),s=sin(rot);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)+pos;gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);}`,
    HEAD +
      `in vec2 uv;out vec4 o;uniform sampler2D t;uniform float alpha,blur,spread,raw;uniform vec4 tint;` +
      BLUR +
      `
  void main(){vec4 c;
    if(spread>.0005){c=vec4(0.);for(int i=0;i<5;i++){float a=float(i)*1.2566+.4;vec2 d=vec2(cos(a),sin(a)*.8)*spread*(.6+.4*float(i%3));vec2 u=uv+d;vec4 s=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):tap(t,u,blur,vec2(0.),vec2(1.));c+=clean(s);}c/=5.;}
    else {c=tap(t,uv,blur,vec2(0.),vec2(1.));if(raw<.5)c=clean(c);}
    if(tint.a>.5)c=vec4(tint.rgb*c.a,c.a);
    o=c*alpha;}`,
  ],
  shd: [
    HEAD +
      `uniform vec2 res,pos,size;out vec2 u;void main(){vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;u=v;vec2 q=v*size+pos;gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);}`,
    HEAD +
      `in vec2 u;out vec4 o;uniform vec4 col;void main(){float d=length(u);float a=col.a*pow(max(0.,1.-d),1.7);o=vec4(col.rgb*a,a);}`,
  ],
  pet: [
    HEAD +
      `layout(location=0) in vec2 g;layout(location=1) in vec4 i0;layout(location=2) in vec4 i1;layout(location=3) in vec4 i2;layout(location=4) in vec4 i3;
  uniform vec2 res;out vec2 uv;out vec3 n;flat out vec4 cell;flat out vec4 fx;
  void main(){vec2 l=g-.5;float bend=i3.x;vec2 pv=vec2(0.,i3.y);
    vec3 q=vec3(l+pv,0.);q.z=bend*(l.x*l.x*1.4+(l.y+.5)*(l.y+.5)*-.55);
    vec3 m=normalize(vec3(-bend*2.8*l.x,bend*1.1*(l.y+.5),1.));
    vec3 c=cos(i1.xyz),s=sin(i1.xyz);
    mat3 X=mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x),Y=mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y),Z=mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.);
    mat3 R=Z*Y*X;q=R*q*i0.z;n=R*m;float per=1./(1.-q.z/1800.);vec2 w=i0.xy+q.xy*per;
    uv=i2.xy+i2.zw*g;cell=i2;fx=vec4(i0.w,i1.w,i3.z,i3.w);gl_Position=vec4(w.x/res.x*2.-1.,1.-w.y/res.y*2.,0.,1.);}`,
    HEAD +
      `in vec2 uv;in vec3 n;flat in vec4 cell;flat in vec4 fx;out vec4 o;uniform sampler2D t;` +
      BLUR +
      `
  void main(){vec4 c=clean(tap(t,uv,fx.y,cell.xy,cell.xy+cell.zw));vec3 m=normalize(n);
    float l=dot(gl_FrontFacing==(m.z>0.)?m:-m,normalize(vec3(-.35,-.6,.75)));
    float v=(uv.y-cell.y)/cell.w;float ao=mix(1.,smoothstep(1.,.25,v)*.5+.5,fx.z);
    c.rgb*=(.9+.16*abs(l))*ao*(m.z<0.?.95:1.)*fx.w;o=c*fx.x;}`,
  ],
  rib: [
    HEAD +
      `layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform vec2 res;out vec4 v;out float dz;void main(){v=vec4(a.zw,b.xy);dz=b.z;gl_Position=vec4(a.x/res.x*2.-1.,1.-a.y/res.y*2.,0.,1.);}`,
    HEAD +
      `in vec4 v;in float dz;out vec4 o;uniform sampler2D t;uniform vec3 col;uniform float side,alpha;
  void main(){if(dz*side<0.)discard;vec3 k=texture(t,vec2(v.x,v.y*.198+.131)).rgb/vec3(.93,.85,.66);
    float e=smoothstep(0.,.07,v.y)*smoothstep(1.,.93,v.y);float sh=v.z;float kn=dot(k,vec3(.333));
    float edge=.72+.28*smoothstep(0.,.2,v.y)*smoothstep(1.,.8,v.y);
    float a=e*alpha*v.w;o=vec4(col*mix(1.,pow(kn,2.2),.85)*sh*edge*a,a);}`,
  ],
};

class Stage {
  constructor(canvas, images, wordCanvas) {
    this.c = canvas;
    this.images = images;
    this.wordCanvas = wordCanvas;
    const gl = (this.gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    }));
    if (!gl) return;
    this.p = {};
    for (const k in PROG) {
      const p = gl.createProgram();
      PROG[k].forEach((s, i) => {
        const o = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
        gl.shaderSource(o, s);
        gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS))
          throw new Error(k + ": " + gl.getShaderInfoLog(o));
        gl.attachShader(p, o);
      });
      gl.linkProgram(p);
      const u = {};
      for (
        let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
        i < n;
        i++
      ) {
        const a = gl.getActiveUniform(p, i);
        u[a.name] = gl.getUniformLocation(p, a.name);
      }
      this.p[k] = { p, u };
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.empty = gl.createVertexArray();

    // petals: one bent grid, many instances
    const N = 8,
      g = [],
      ix = [];
    for (let y = 0; y <= N; y++)
      for (let x = 0; x <= N; x++) g.push(x / N, y / N);
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const a = y * (N + 1) + x;
        ix.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1);
      }
    this.count = ix.length;
    this.inst = new Float32Array(16 * 260);
    this.vaoP = gl.createVertexArray();
    gl.bindVertexArray(this.vaoP);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    this.bufI = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufI);
    gl.bufferData(gl.ARRAY_BUFFER, this.inst.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 4; i++) {
      gl.enableVertexAttribArray(i + 1);
      gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 64, i * 16);
      gl.vertexAttribDivisor(i + 1, 1);
    }

    // ribbon strip
    this.rn = 260;
    this.rib = new Float32Array(this.rn * 2 * 8);
    this.vaoR = gl.createVertexArray();
    gl.bindVertexArray(this.vaoR);
    this.bufR = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufR);
    gl.bufferData(gl.ARRAY_BUFFER, this.rib.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
    gl.bindVertexArray(null);
    this.tex = {};
  }
  load() {
    const gl = this.gl;
    if (!gl) return;
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const up = (k, src) => {
      const t = (this.tex[k] = gl.createTexture());
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      const w = k === "knit" ? gl.REPEAT : gl.CLAMP_TO_EDGE;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
      );
    };
    for (const k in this.images) up(k, this.images[k]);
    for (const k in this.wordCanvas) up("w_" + k, this.wordCanvas[k]);
  }
  size(w, h, d) {
    if (!this.gl) return;
    this.w = w;
    this.h = h;
    const W = Math.round(w * d),
      H = Math.round(h * d);
    if (this.c.width !== W || this.c.height !== H) {
      this.c.width = W;
      this.c.height = H;
      if (this.fbo) this.makeFbo();
      this.gl.clearColor(...hex(PAPER), 1);
      this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    }
  }
  makeFbo() {
    const gl = this.gl;
    if (this.fbo) {
      gl.deleteFramebuffer(this.fbo);
      gl.deleteTexture(this.tex.fbo);
    }
    const t = (this.tex.fbo = gl.createTexture());
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      (this.fw = (this.c.width * 0.7) | 0),
      (this.fh = (this.c.height * 0.7) | 0),
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      null,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      t,
      0,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  dropFbo() {
    if (this.fbo && this.gl) {
      this.gl.deleteFramebuffer(this.fbo);
      this.gl.deleteTexture(this.tex.fbo);
      this.fbo = null;
    }
  }
  begin() {
    this.gl.viewport(0, this.oy || 0, this.c.width, this.c.height);
  }
  use(k, tex) {
    const gl = this.gl,
      { p, u } = this.p[k];
    gl.useProgram(p);
    if (u.res) gl.uniform2f(u.res, this.w, this.h);
    if (tex) gl.bindTexture(gl.TEXTURE_2D, this.tex[tex]);
    return u;
  }
  bg(a, b, wipe, rays, rayA, vig) {
    const gl = this.gl,
      u = this.use("bg");
    gl.uniform3fv(u.a, a);
    gl.uniform3fv(u.b, b);
    gl.uniform4fv(u.wipe, wipe);
    gl.uniform1f(u.rays, rays);
    gl.uniform1f(u.rayA, rayA);
    gl.uniform1f(u.vig, vig);
    gl.uniform1f(u.wide, this.w > this.h ? 0.75 : 1);
    gl.bindVertexArray(this.empty);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  sprite(tex, x, y, w, h, o = {}) {
    if ((o.alpha ?? 1) < 0.003) return;
    const gl = this.gl,
      u = this.use("spr", tex);
    gl.uniform2f(u.pos, x, y);
    gl.uniform2f(u.size, w, h);
    gl.uniform1f(u.rot, o.rot || 0);
    gl.uniform4fv(u.uvr, o.uv || [0, 0, 1, 1]);
    gl.uniform1f(u.alpha, o.alpha ?? 1);
    gl.uniform1f(u.blur, o.blur || 0);
    gl.uniform1f(u.spread, o.spread || 0);
    gl.uniform1f(u.raw, o.raw ? 1 : 0);
    gl.uniform4fv(u.tint, o.tint ? [...o.tint, 1] : [0, 0, 0, 0]);
    gl.bindVertexArray(this.empty);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  shadow(x, y, w, h, col, a) {
    if (a < 0.003) return;
    const gl = this.gl,
      u = this.use("shd");
    gl.uniform2f(u.pos, x, y);
    gl.uniform2f(u.size, w, h);
    gl.uniform4f(u.col, ...col, a);
    gl.bindVertexArray(this.empty);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  petals(list, sheet = "petals") {
    const n = Math.min(list.length, 260);
    if (!n) return;
    const gl = this.gl,
      I = this.inst,
      cols = sheet === "big" ? 2 : 4,
      rows = sheet === "big" ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const p = list[i],
        o = i * 16;
      I[o] = p.x;
      I[o + 1] = p.y;
      I[o + 2] = p.s;
      I[o + 3] = p.a ?? 1;
      I[o + 4] = p.rx || 0;
      I[o + 5] = p.ry || 0;
      I[o + 6] = p.rz || 0;
      I[o + 7] = p.blur || 0;
      I[o + 8] = (p.c % cols) / cols;
      I[o + 9] = Math.floor(p.c / cols) / rows;
      I[o + 10] = 1 / cols;
      I[o + 11] = 1 / rows;
      I[o + 12] = p.bend ?? 0.5;
      I[o + 13] = p.pv || 0;
      I[o + 14] = p.ao || 0;
      I[o + 15] = p.tone ?? 1;
    }
    this.use("pet", sheet);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufI);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, I, 0, n * 16);
    gl.bindVertexArray(this.vaoP);
    gl.drawElementsInstanced(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0, n);
  }
  ribbonBuild(pts, width) {
    const R = this.rib,
      n = this.rn;
    let len = 0;
    for (let i = 0; i < n; i++) {
      const p = pts[i],
        a = pts[Math.max(0, i - 1)],
        b = pts[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0],
        ty = b[1] - a[1];
      const l = Math.hypot(tx, ty) || 1;
      tx /= l;
      ty /= l;
      if (i) len += Math.hypot(p[0] - a[0], p[1] - a[1]);
      const taper = Math.min(1, i / 5, (n - 1 - i) / 5),
        tw = 0.86 + 0.14 * Math.sin(p[3] * 2 + 0.6),
        w = width * 0.5 * tw,
        sh =
          (0.86 + 0.16 * clamp(p[2] * 0.5 + 0.5)) *
          (0.95 + 0.08 * Math.sin(p[3] * 3));
      for (let s = 0; s < 2; s++) {
        const o = (i * 2 + s) * 8,
          k = s ? 1 : -1;
        R[o] = p[0] - ty * w * k;
        R[o + 1] = p[1] + tx * w * k;
        R[o + 2] = len / (width * 5.05);
        R[o + 3] = s;
        R[o + 4] = sh;
        R[o + 5] = taper;
        R[o + 6] = p[2];
        R[o + 7] = 0;
      }
    }
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufR);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, R);
  }
  ribbon(side, col, alpha) {
    if (alpha < 0.003) return;
    const gl = this.gl,
      u = this.use("rib", "knit");
    gl.uniform3fv(u.col, col);
    gl.uniform1f(u.side, side);
    gl.uniform1f(u.alpha, alpha);
    gl.bindVertexArray(this.vaoR);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.rn * 2);
  }
}

/* ─── Fonts & Scoped Styles ───────────────────────────────── */
const injectAssets = () => {
  if (document.getElementById("loopwell-hero-styles")) return;
  const st = document.createElement("style");
  st.id = "loopwell-hero-styles";
  st.textContent = `
    @font-face{font-family:Newsreader;src:url(https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2) format("woff2");font-weight:300 600;font-style:normal;font-display:block}
    @font-face{font-family:Newsreader;src:url(https://fonts.gstatic.com/s/newsreader/v26/cY9CfjOCX1hbuyalUrK439vCjohC.woff2) format("woff2");font-weight:300 600;font-style:italic;font-display:block}
    @font-face{font-family:"Instrument Sans";src:url(https://fonts.gstatic.com/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2) format("woff2");font-weight:400 700;font-display:block}

    .lw-main{--u:1px;--ink:#fff3e6;--plum:#4a2f3a;--rose:#b04a60;--cream:#f3e6cf;display:block;position:relative;height:calc(200vh + 2900px);height:calc(200svh + 2900px);background:var(--cream);font-family:"Instrument Sans",sans-serif;font-weight:500;color:var(--plum);-webkit-font-smoothing:antialiased;overflow-x:clip}
    .lw-main *{box-sizing:border-box}
    .lw-main a,.lw-main button{color:inherit;text-decoration:none;background:none;border:0;font:inherit;cursor:pointer}
    .lw-main a:focus-visible,.lw-main button:focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:4px}
    .lw-main svg{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
    .lw-stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;overflow:clip}
    .lw-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
    .lw-hero,.lw-finale{position:absolute;inset:0;will-change:transform}
    .lw-hero{color:var(--ink);touch-action:pan-y;user-select:none;-webkit-user-select:none}
    .lw-finale{visibility:hidden}
    .lw-stage::after{content:"";position:absolute;inset:0;z-index:5;background:rgba(74,47,58,.004);will-change:transform;pointer-events:none}
    .lw-ui{position:absolute;inset:0}
    .lw-hero .lw-ui{opacity:0}
    .lw-label{margin:0;font-size:max(11px,calc(var(--u)*13));letter-spacing:.2em;line-height:1.2;white-space:nowrap}
    .lw-copy{position:absolute;left:calc(var(--u)*58);bottom:calc(var(--u)*126);display:flex;flex-direction:column;align-items:flex-start}
    .lw-head{margin:0;font-family:Newsreader,serif;font-weight:400;font-size:calc(var(--u)*63.5);line-height:1.087;letter-spacing:-.012em;margin-top:calc(var(--u)*26)}
    .lw-ln{display:block;overflow:hidden;padding:0 .12em .2em .03em;margin-bottom:-.2em;white-space:nowrap}
    .lw-ln>span{display:block;will-change:transform}
    .lw-ln:last-child{font-style:italic;font-size:1.25em;line-height:.93;padding-bottom:.28em;margin-bottom:-.28em}
    .lw-line{margin:0;font-size:max(12px,calc(var(--u)*19));margin-top:calc(var(--u)*27);font-weight:450;line-height:1.3;white-space:nowrap}
    .lw-cta{display:flex;align-items:center;gap:.6em;font-weight:600;font-size:max(11px,calc(var(--u)*15.5));letter-spacing:.2em;line-height:1;padding:max(7px,calc(var(--u)*10)) 0;margin-top:calc(var(--u)*28);white-space:nowrap}
    .lw-cta svg{width:1.35em;height:.8em}
    .lw-made{position:absolute;right:calc(var(--u)*53);top:calc(var(--u)*151);text-align:right}
    .lw-made .lw-made-text{margin:0;font-family:Newsreader,serif;font-style:italic;font-weight:400;font-size:max(14px,calc(var(--u)*22));letter-spacing:-.01em;margin-top:calc(var(--u)*12);white-space:nowrap;line-height:1.2}
    .lw-foot{position:absolute;left:calc(var(--u)*58);right:calc(var(--u)*56);bottom:calc(var(--u)*47);height:0;display:flex;align-items:center;justify-content:space-between}
    .lw-count{margin:0;font-size:max(12px,calc(var(--u)*17));letter-spacing:.08em;white-space:nowrap}
    .lw-count i{font-family:Newsreader,serif;font-weight:600;font-size:1.42em;letter-spacing:0;margin-right:.25em}
    .lw-arrows{position:absolute;left:49.8%;transform:translateX(-50%);display:flex}
    .lw-arrows button{width:max(38px,calc(var(--u)*51));height:max(36px,calc(var(--u)*44));display:grid;place-items:center}
    .lw-arrows svg{width:max(22px,calc(var(--u)*29));height:12px;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
    .lw-arrows button:first-child:hover svg{transform:translateX(-4px)}
    .lw-arrows button:last-child:hover svg{transform:translateX(4px)}
    .lw-hint{font-size:max(11px,calc(var(--u)*14.5));letter-spacing:.2em;padding:8px 0;white-space:nowrap}
    .lw-big{margin:0;position:absolute;left:calc(var(--u)*72);top:calc(var(--u)*113);font-family:Newsreader,serif;font-weight:400;font-size:calc(var(--u)*102);line-height:.905;letter-spacing:-.025em;white-space:nowrap;opacity:0;will-change:transform,opacity}
    .lw-big i{display:block;color:var(--rose);letter-spacing:-.02em}
    .lw-mark{margin:0;position:absolute;left:50%;top:78%;transform:translate(-50%,-50%);font-family:Newsreader,serif;font-weight:500;font-size:max(30px,calc(var(--u)*46));letter-spacing:-.02em;color:var(--plum);pointer-events:none}

    .lw-tall .lw-copy{left:20px;bottom:calc(var(--u)*74)}
    .lw-tall .lw-head{font-size:calc(var(--u)*42);margin-top:calc(var(--u)*9)}
    .lw-tall .lw-line{font-size:max(12px,calc(var(--u)*14.5));margin-top:calc(var(--u)*15)}
    .lw-tall .lw-cta{letter-spacing:.14em;font-size:max(11px,calc(var(--u)*12));margin-top:calc(var(--u)*5)}
    .lw-tall .lw-label{letter-spacing:.14em;font-size:max(11px,calc(var(--u)*11))}
    .lw-tall .lw-made{right:20px;top:auto;bottom:calc(var(--u)*204)}
    .lw-tall .lw-made .lw-made-text{font-size:max(14px,calc(var(--u)*16));margin:calc(var(--u)*5) 0 0 auto}
    .lw-narrow .lw-made .lw-made-text{white-space:normal;width:7.6em}
    .lw-tall .lw-foot{left:20px;right:20px;bottom:calc(var(--u)*36)}
    .lw-tall .lw-count{font-size:max(12px,calc(var(--u)*13))}
    .lw-tall .lw-hint{font-size:max(11px,calc(var(--u)*11));letter-spacing:.08em}
    .lw-tall .lw-big{left:20px;top:calc(var(--u)*92);font-size:calc(var(--u)*51)}
    .lw-narrow .lw-hint{letter-spacing:.04em}
    .lw-narrow .lw-arrows{left:47%}
    @media (max-width:340px){.lw-narrow .lw-arrows{left:39%}}
    @media (prefers-reduced-motion:reduce){.lw-arrows svg{transition:none}}
  `;
  document.head.appendChild(st);
};

/* ─── Component ───────────────────────────────────────────── */
const Hero = () => {
  const mainRef = useRef(null);
  const stageElRef = useRef(null);
  const canvasRef = useRef(null);
  const heroSecRef = useRef(null);
  const finaleSecRef = useRef(null);
  const heroUiRef = useRef(null);
  const copyRef = useRef(null);
  const labelRef = useRef(null);
  const lineRef = useRef(null);
  const ctaRef = useRef(null);
  const madeLabelRef = useRef(null);
  const madeRef = useRef(null);
  const numRef = useRef(null);
  const markRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const hintRef = useRef(null);
  const big1Ref = useRef(null);
  const big2Ref = useRef(null);
  const line0Ref = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

  useEffect(() => {
    injectAssets();

    const mainEl = mainRef.current;
    const stageEl = stageElRef.current;
    const canvas = canvasRef.current;
    const heroSec = heroSecRef.current;
    const finaleSec = finaleSecRef.current;
    const heroUi = heroUiRef.current;
    const copyEl = copyRef.current;
    const lines = [line0Ref.current, line1Ref.current, line2Ref.current];
    const el = {
      label: labelRef.current,
      line: lineRef.current,
      cta: ctaRef.current,
      made: madeRef.current,
      madeLabel: madeLabelRef.current,
      num: numRef.current,
      mark: markRef.current,
      big1: big1Ref.current,
      big2: big2Ref.current,
    };

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const images = {};
    const wordCanvas = {};
    const GUST = SLIDES.map((_, i) => [seeds(100 + i, 5), seeds(200 + i, 4)]);
    const AMB = SLIDES.map((_, i) => seeds(300 + i, 5));
    const FLOWER = seeds(7, 46);
    const LOOSE = seeds(9, 17);
    const PUFF = SLIDES.map((_, i) => seeds(500 + i, 6));
    const GATHER = seeds(77, 8);
    const DEG = Math.PI / 180;
    const T = 1.7;
    const HOLD = 1;
    const INTRO = 2.7;

    const L = {
      q: 1,
      w: 0,
      h: 0,
      u: 1,
      tall: false,
      copy: 0,
      pin: 2900,
      top: 0,
      d: 1,
    };
    const state = {
      cur: 0,
      tr: null,
      queue: 0,
      intro: reduced ? null : 0,
      hold: 0,
      drag: false,
    };

    let stage = null;
    let shown = -1;
    let seen = 0,
      late = 0,
      last = 0,
      sy = 0,
      sv = 0,
      ready = false,
      run = null,
      rafId = 0,
      disposed = false;

    const layout = () => {
      const w = document.documentElement.clientWidth;
      const h = stageEl.clientHeight;
      if (!w || !h) return;
      L.w = w;
      L.h = h;
      L.tall = w / h < 0.9;
      L.u = L.tall ? Math.min(w / 390, h / 844) : Math.min(w / 1440, h / 900);
      mainEl.style.setProperty("--u", L.u + "px");
      mainEl.classList.toggle("lw-tall", L.tall);
      mainEl.classList.toggle("lw-narrow", w < 620);
      L.copy = copyEl.offsetTop;
      const d = Math.min(window.devicePixelRatio || 1, 1.5) * L.q;
      stage.size(w, h, d);
      L.pin = 2900;
      L.top = h;
      L.d = d;
    };

    const geom = (s) => {
      const { w, h, u, tall } = L;
      let ih, cx, cy;
      if (tall) {
        const top = 60 * u,
          bot = L.copy - 6 * u;
        ih = Math.min((bot - top) * 1.03, w * 1.16);
        cx = w * 0.5;
        cy = (top + bot) / 2 + 4 * u;
      } else {
        ih = 694 * u;
        cx = w * 0.495;
        cy = h - 74 * u - ih * 0.484;
      }
      const iw = ih * 0.8;
      const x = cx;
      const k = ih / 694;
      return {
        x,
        y: cy,
        ih,
        iw,
        k,
        tx: x + (s.tie[0] - 0.5) * iw + (tall ? 0 : 22 * u),
        ty: cy + (s.tie[1] - 0.5) * ih,
        R: tall ? Math.min(w * 0.43, 392 * k) : 392 * u,
      };
    };

    const ambient = (i, t) => {
      const s = SLIDES[i],
        { w, h, u, tall } = L,
        flip = i % 2;
      return REST.map((p, j) => {
        const r = AMB[i][j];
        let fx = p[0] + (r[6] - 0.5) * 0.03,
          fy = p[1] + (r[7] - 0.5) * 0.05;
        if (flip && j !== 1 && j !== 4) fy = mix(fy, 0.98 - fy, 0.35);
        if (i && j === 1 && !tall) {
          fx = 0.262;
          fy = 0.375;
        }
        if (tall) {
          fx = 0.5 + (fx - 0.5) * 1.12;
          fy = 0.1 + fy * 0.52;
        }
        const a = t * 0.32 + r[8] * 6.28;
        return {
          x: fx * w + Math.sin(a) * 13 * u,
          y: fy * h + Math.cos(a * 0.8) * 10 * u,
          s: p[2] * 1.32 * (tall ? u * 0.78 : u),
          c: s.cells[j % 4],
          rx: Math.sin(a * 0.7 + r[0] * 6) * 0.55,
          ry: Math.cos(a * 0.6 + r[1] * 6) * 0.6,
          rz: r[2] * 6.28 + Math.sin(a * 0.5) * 0.35,
          bend: 0.7,
          blur: j === 4 ? 0.006 : 0,
        };
      });
    };

    const gust = (i, k, s, dir, back, front) => {
      const { w, h, u } = L,
        S = SLIDES[i],
        z = L.tall ? u * 0.8 : u;
      for (const [j, r] of GUST[i][k].entries()) {
        const st = k ? 0.16 + j * 0.07 : j * 0.04,
          dur = 0.75 + r[1] * 0.3,
          t = (s - st) / dur;
        if (t <= 0 || t >= 1) continue;
        const e = mix(t, io(t), 0.5),
          size = (46 + r[3] * 40) * z;
        let x = mix(w + size, -size - w * 0.05, e);
        if (dir < 0) x = w - x;
        const y =
          ((j * 0.618 + k * 0.31 + r[2] * 0.12) % 1) * h * 0.94 +
          h * 0.03 +
          Math.sin(t * 3 + r[4] * 6) * h * 0.05;
        (j % 2 ? front : back).push({
          x,
          y,
          s: size,
          c: S.cells[j % 4],
          ...spin([r[5], r[6], r[7], r[8], r[9], r[10]], s, 4),
          bend: 0.8,
        });
      }
    };

    const settle = (i, t, s, dir, back, front) => {
      for (const [j, p] of ambient(i, t).entries()) {
        const e = outCubic(seg(s, 0.3 + j * 0.06, 1.25 + j * 0.06));
        if (e <= 0) continue;
        p.x += dir * (1 - e) * L.w * 1.1;
        p.rz += (1 - e) * 4;
        (j === 1 ? front : back).push(p);
      }
    };

    const ribbonPts = (st, g, o, t) => {
      const n = st.rn,
        pts = [];
      for (let i = 0; i < n; i++) {
        const q = i / (n - 1),
          a = mix(o.from, o.to, q),
          turn = Math.max(0, a - Math.PI * 0.6) / (Math.PI * 2);
        const b = o.m * a,
          wob =
            Math.sin(b * 2 + t * 0.9) * 4 * g.k +
            Math.sin(b * 3 - t * 0.6) * 3 * g.k,
          rad = o.R * (1 - 0.1 * Math.min(1, turn) * o.wind);
        pts.push([
          o.cx + o.m * Math.sin(a) * rad,
          o.cy + Math.cos(a) * o.ry - o.climb * Math.min(1.25, turn) + wob,
          Math.cos(a),
          a,
        ]);
      }
      st.ribbonBuild(pts, 23 * g.k * io(clamp((o.to - o.from) / 0.9)));
    };

    const wrapRibbon = (st, g, s, t, dir) => {
      const E = 82 * DEG,
        wrap = io(seg(s, 0.56, 1.2)),
        to = E + wrap * 500 * DEG;
      const from = mix(
        mix(E, -E, outCubic(seg(s, 0.34, 0.62))),
        to,
        io(seg(s, 0.98, T)),
      );
      ribbonPts(
        st,
        g,
        {
          from,
          to,
          m: dir,
          ry: mix(-34, 78, io(seg(s, 0.56, 0.95))) * g.k,
          climb: g.ih * 0.47 * wrap,
          wind: wrap,
          R: g.R * mix(1.08, 1, wrap),
          cx: mix(L.w * 0.5, g.tx, wrap),
          cy: g.ty - 18 * g.k - mix(30, 0, wrap) * g.k,
        },
        t,
      );
    };

    const drawBouquet = (st, i, g, t, o = {}) => {
      const sway = Math.sin(t * 0.7 + i) * 0.009 * (o.sway ?? 1);
      const px = g.ih * 0.42;
      st.sprite(
        SLIDES[i].id,
        g.x + (o.dx || 0) + Math.sin(sway) * px * 0.35,
        g.y + (o.dy || 0),
        g.iw * (o.sc || 1),
        g.ih * (o.sc || 1),
        {
          rot: sway,
          alpha: o.alpha ?? 1,
          blur: o.blur || 0,
          spread: o.spread || 0,
        },
      );
    };

    const word = (st, i, g, alpha, dx) => {
      const c = wordCanvas[SLIDES[i].id],
        { w, h, u, tall } = L;
      const ww = tall ? w * 0.94 : Math.min(c.wide, 900) * u,
        wh = (ww * c.height) / c.width;
      const cy = tall ? g.y - g.ih * 0.37 : h * 0.215;
      st.sprite(
        "w_" + SLIDES[i].id,
        (tall ? w * 0.5 : w * 0.492) + dx,
        cy,
        (ww * c.width) / c.inner,
        (wh * c.width) / c.inner,
        { alpha, raw: 1, tint: hex(SLIDES[i].dark ? CREAM : INK) },
      );
    };

    const renderIntro = (st, q, t) => {
      const { w, h } = L,
        fade = 1 - io(seg(q, 1.5, 2.25));
      if (fade <= 0) return;
      const gl = st.gl;
      if (!st.fbo) st.makeFbo();
      gl.bindFramebuffer(gl.FRAMEBUFFER, st.fbo);
      gl.viewport(0, 0, st.fw, st.fh);
      const p = hex(PAPER);
      st.bg(p, p, [0, 0, 0, 0], 0, 0, 0.3);
      const base = Math.min(w, h * 1.3),
        cx = w * 0.5,
        cy = h * 0.46,
        D = Math.hypot(w, h);
      const grow =
          inQuad(seg(q, 0.35, 1.5)) * 0.55 + io(seg(q, 0.35, 1.5)) * 0.45,
        R = mix(base * 0.115, D * 0.74, grow),
        turn = q * 0.22;
      const open = mix(0.62, 1, io(seg(q, 0.3, 1.3))),
        list = [],
        n = FLOWER.length;
      for (let i = n - 1; i >= 0; i--) {
        const f = i / (n - 1),
          r = FLOWER[i],
          show = io(clamp((open - f * 0.92) * 9 + 0.35));
        if (show <= 0) continue;
        const ang = i * 2.39996 + turn * (1 - f * 0.5) + (r[0] - 0.5) * 0.2,
          len = R * mix(0.36, 1.18, Math.pow(f, 0.8)) * show,
          lift = mix(1.05, 0.12, Math.pow(f, 0.6));
        list.push({
          x: cx + Math.cos(ang) * R * f * 0.1,
          y: cy + Math.sin(ang) * R * f * 0.1,
          s: len,
          c:
            f < 0.25
              ? [0, 1][i % 2]
              : f < 0.6
                ? [1, 2][i % 2]
                : [2, 3, 1][i % 3],
          rx: -lift,
          ry: (r[1] - 0.5) * 0.3,
          rz: ang + Math.PI / 2,
          bend: 0.55 + r[2] * 0.3,
          pv: -0.47,
          ao: 1,
          tone: mix(0.9, 1.06, f),
        });
      }
      for (let i = 0; i < 7; i++) {
        const an = i * 2.39996 + turn * 1.2;
        list.push({
          x: cx + Math.cos(an) * R * 0.075,
          y: cy + Math.sin(an) * R * 0.075,
          s: R * mix(0.44, 0.24, i / 6),
          c: i % 2,
          rx: -0.25,
          ry: 0.2,
          rz: an + Math.PI / 2,
          bend: 0.8,
          ao: 1,
          tone: mix(0.8, 1, i / 6),
        });
      }
      const fly = mix(io(seg(q, 0, 0.9)), inQuad(seg(q, 0, 0.9)), 0.5),
        loose = LOOSE.map((r, i) => {
          const a = (i / LOOSE.length) * 6.283 + r[0] * 0.3 + q * 0.35,
            d = mix(base * 0.215, D * 0.72, fly) * (1 + (r[1] - 0.5) * 0.22);
          return {
            x: cx + Math.cos(a) * d,
            y: cy + Math.sin(a) * d,
            s: base * (0.07 + r[2] * 0.05) * mix(1, 2.1, fly),
            c: i % 4,
            ...spin(r.slice(3, 9), q, 2.4),
            bend: 0.8,
            blur: fly > 0.3 ? 0.004 + r[9] * 0.008 : 0,
          };
        });
      st.petals(loose);
      st.petals(list, "big");
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      st.begin();
      st.sprite("fbo", w / 2, h / 2, w, h, {
        alpha: fade,
        raw: 1,
        uv: [0, 1, 1, -1],
      });
    };

    const renderHero = (t) => {
      const st = stage,
        { w, h, u } = L;
      st.begin();
      if (state.intro !== null && state.intro < 1.5) {
        renderIntro(st, state.intro, t);
        return;
      }
      const tr = state.tr,
        i = tr ? tr.to : state.cur,
        S = SLIDES[i],
        g = geom(S),
        bg = hex(S.bg),
        back = [],
        front = [];
      const s = tr ? tr.s : 99,
        dir = tr ? tr.dir : 1,
        intro = state.intro;
      const cool = S.dark
          ? mix3(bg, [0.2, 0.16, 0.42], 0.22)
          : mix3(bg, [0.7, 0.77, 0.96], 0.42),
        now = mix3(cool, bg, io(seg(s, 0.85, 1.6)));
      let a = now,
        wipe = [0, 0, 0, 0],
        rays = 0;
      if (s < 0.72) {
        const A = SLIDES[tr.from],
          q = io(seg(s, 0.2, 0.7)) * Math.hypot(w, h * 0.55) * 1.03;
        a = mix3(
          hex(A.bg),
          cool.map((v, k) => mix(v, [0.8, 0.62, 0.8][k], 0.45)),
          io(seg(s, 0.06, 0.4)),
        );
        wipe = [
          dir > 0 ? w * 1.02 : -w * 0.02,
          h * 0.48,
          q,
          q > 0 ? 26 * u + q * 0.05 : 0,
        ];
      }
      if (tr && S.rays)
        rays = io(seg(s, 0.3, 0.7)) * (1 - io(seg(s, 1.0, 1.65)));
      const vig = (S2) => (S2.dark ? 1 : 0.32),
        shade = (S2) =>
          S2.dark
            ? [0.14, 0.03, 0.08]
            : mix3(hex(S2.bg), [0.25, 0.12, 0.16], 0.75),
        deep = (S2) => (S2.dark ? 0.42 : 0.3);
      st.bg(
        a,
        now,
        wipe,
        rays,
        t * 0.12,
        tr ? mix(vig(SLIDES[tr.from]), vig(S), io(seg(s, 0.06, 0.6))) : vig(S),
      );
      const floor = (q) => (L.tall ? q.y + q.ih * 0.49 : h - 70 * u),
        old = s < 0.56 ? SLIDES[tr.from] : null,
        go2 = old && geom(old),
        od = old ? -dir * w * 0.2 * inQuad(seg(s, 0, 0.55)) : 0,
        oa = old ? 1 - io(seg(s, 0.16, 0.54)) : 0;
      const ia = tr
          ? io(seg(s, 0.44, 0.74))
          : intro !== null
            ? io(seg(intro, 1.7, 2.0))
            : 1,
        id = tr ? dir * w * 0.2 * (1 - outQuint(seg(s, 0.42, 1.45))) : 0;
      if (old)
        st.shadow(
          go2.x + od,
          floor(go2),
          go2.ih * 0.42,
          go2.ih * 0.05,
          shade(old),
          deep(old) * oa,
        );
      st.shadow(
        g.x + id,
        floor(g),
        g.ih * 0.42,
        g.ih * 0.05,
        shade(S),
        deep(S) * (tr ? ia : 1),
      );
      if (old)
        word(
          st,
          tr.from,
          go2,
          (old.dark ? 0.2 : 0.1) * (1 - io(seg(s, 0, 0.32))),
          od * 0.5,
        );
      word(
        st,
        i,
        g,
        (S.dark ? 0.2 : 0.1) * (tr ? io(seg(s, 0.5, 1.0)) : 1),
        tr ? dir * w * 0.06 * (1 - outCubic(seg(s, 0.5, 1.3))) : 0,
      );
      if (tr) {
        gust(tr.from, 0, s, dir, back, front);
        gust(i, 1, s, dir, back, front);
        for (const [j, p] of ambient(tr.from, t).entries()) {
          const e = inQuad(seg(s, j * 0.025, 0.5 + j * 0.025));
          if (e >= 1) continue;
          p.x -= dir * e * w * 1.15;
          (j === 1 ? front : back).push(p);
        }
      }
      settle(i, t, s, dir, back, front);
      st.petals(back);
      const rib = tr && s > 0.34 && s < T,
        col =
          rib &&
          mix3(
            hex(SLIDES[tr.from].yarn),
            hex(S.yarn),
            0.25 + 0.75 * io(seg(s, 0.6, 0.95)),
          );
      if (rib) {
        wrapRibbon(st, g, s, t, dir);
        st.ribbon(-1, col, 1);
      }
      if (oa > 0)
        drawBouquet(st, tr.from, go2, t, {
          dx: od,
          alpha: oa,
          blur: 0.012 * seg(s, 0.16, 0.54),
        });
      const f = intro !== null ? seg(intro, 1.75, 2.3) : 1;
      if (ia > 0)
        drawBouquet(st, i, g, t, {
          dx: id,
          alpha: ia,
          blur: tr ? 0.018 * (1 - io(seg(s, 0.44, 0.86))) : 0.012 * (1 - f),
          spread: 0.05 * (1 - outCubic(f)),
        });
      if (rib) st.ribbon(1, col, 1);
      st.petals(front);
      if (intro !== null) renderIntro(st, intro, t);
    };

    const setText = (i) => {
      if (shown === i) return;
      shown = i;
      const s = SLIDES[i],
        n = "0" + (i + 1);
      el.label.textContent = n + " - " + s.label;
      lines.forEach((l, k) => {
        if (l) l.textContent = s.head[k];
      });
      el.line.textContent = s.line;
      el.made.textContent = s.made;
      el.num.textContent = n;
    };

    const renderText = () => {
      const tr = state.tr,
        q = state.intro;
      let ink = SLIDES[state.cur].dark ? CREAM : INK;
      let y = [0, 0, 0],
        soft = 1,
        det = 1,
        full = 1;
      if (tr) {
        const s = tr.s,
          out = s < 0.5;
        setText(out ? tr.from : tr.to);
        const A = hex(SLIDES[tr.from].dark ? CREAM : INK),
          B = hex(SLIDES[tr.to].dark ? CREAM : INK);
        ink = css(mix3(A, B, io(seg(s, 0.22, 0.5))));
        y = y.map((_, k) =>
          out
            ? -134 * inQuad(seg(s, k * 0.04, 0.2 + k * 0.04))
            : 136 * (1 - outQuint(seg(s, 0.66 + k * 0.08, 1.36 + k * 0.08))),
        );
        soft = out ? 1 - io(seg(s, 0, 0.2)) : io(seg(s, 0.85, 1.35));
        det = out ? 1 - io(seg(s, 0, 0.2)) : io(seg(s, 1.0, 1.5));
      } else {
        setText(state.cur);
        if (q !== null) {
          full = io(seg(q, 1.4, 1.75));
          y = y.map(
            (_, k) =>
              136 * (1 - outQuint(seg(q, 1.45 + k * 0.12, 2.1 + k * 0.12))),
          );
          soft = io(seg(q, 1.9, 2.4));
          det = io(seg(q, 2.2, 2.7));
        }
      }
      heroUi.style.opacity = full;
      heroUi.style.color = ink;
      lines.forEach((l, k) => {
        if (l)
          l.style.transform = y[k] ? `translateY(${y[k].toFixed(2)}%)` : "none";
      });
      el.label.style.opacity = el.line.style.opacity = soft;
      el.cta.style.opacity = soft;
      el.made.style.opacity = el.madeLabel.style.opacity = det;
      if (el.mark) {
        if (q === null) {
          el.mark.style.display = "none";
          el.mark = null;
        } else {
          el.mark.style.opacity = 1 - io(seg(q, 0.55, 0.95));
        }
      }
    };

    const fpos = (f) => {
      const { w, h, u, tall } = L;
      if (tall) {
        const p = TALLPOS[f.i],
          ih = p[2] * Math.min(u * 1.02, w / 370);
        return { x: p[0] * w, y: p[1] * h - ih * 0.484, ih };
      }
      const sp = Math.min(1.22, w / (1440 * u));
      return {
        x: w / 2 + (f.x - 720) * u * sp,
        y: h - (900 - f.b) * u - f.ih * u * 0.484,
        ih: f.ih * u,
      };
    };

    const renderFinale = (q, t) => {
      const st = stage,
        { w, h, u } = L;
      st.begin();
      const p = hex(PAPER);
      st.bg(p, p, [0, 0, 0, 0], 0, 0, 0.22);
      const z = L.tall ? u * 0.8 : u,
        back = [],
        front = [];
      st.shadow(w / 2, h * 0.96, w * 0.75, h * 0.2, [0.62, 0.45, 0.3], 0.1);
      for (const f of FIN) {
        const a = seg(q, ...f.at);
        if (a <= 0) continue;
        const g = fpos(f);
        st.shadow(
          g.x,
          g.y + g.ih * 0.482,
          g.ih * 0.3,
          g.ih * 0.045,
          [0.4, 0.24, 0.16],
          0.36 * io(seg(a, 0.2, 0.8)),
        );
      }
      FREST.forEach((r, j) => {
        const F = FIN.find((f) => f.i === r[2]),
          k = io(seg(q, F.at[1] - 0.12, F.at[1] + 0.12));
        if (k <= 0) return;
        const a = t * 0.3 + j * 2,
          g = fpos(F);
        const y0 = L.tall ? 0.25 + r[1] * 0.3 : r[1];
        if (L.tall && j === 5) return;
        back.push({
          x: mix(g.x, r[0] * w, k) + Math.sin(a) * 9 * u,
          y: mix(g.y, y0 * h, k) + Math.cos(a * 0.8) * 8 * u,
          s: 58 * z,
          a: k,
          c: SLIDES[r[2]].cells[j % 4],
          rx: Math.sin(a) * 0.5,
          ry: Math.cos(a * 0.7) * 0.6,
          rz: j * 1.7 + Math.sin(a * 0.5) * 0.3,
          bend: 0.7,
        });
      });
      for (const f of FIN) {
        const k = seg(q, f.at[1] - 0.13, f.at[1] + 0.13);
        if (k <= 0 || k >= 1) continue;
        const g = fpos(f),
          v = f.t || [0, -0.3];
        PUFF[f.i].forEach((r, j) => {
          const a = (j / 6) * 6.283 + r[0] * 0.6,
            d = glide(k) * g.ih * (0.3 + r[1] * 0.22);
          back.push({
            x:
              g.x +
              v[0] * g.ih * 1.5 * (0.5 + glide(k) * 0.5) +
              Math.cos(a) * d,
            y:
              g.y -
              g.ih * 0.12 +
              v[1] * g.ih * 1.5 * (0.5 + glide(k) * 0.5) +
              Math.sin(a) * d +
              k * k * 40 * u,
            s: (30 + r[2] * 26) * z,
            a: io(seg(k, 0, 0.3)) * (1 - io(seg(k, 0.5, 1))),
            c: SLIDES[f.i].cells[j % 4],
            ...spin(r.slice(3, 9), k * 2, 1),
            bend: 0.8,
          });
        });
      }
      st.petals(back);
      const gk = seg(q, -0.06, 0.2),
        R0 = fpos(FIN[5]);
      if (gk < 1)
        GATHER.forEach((r, j) => {
          const a = (j / 8) * 6.283 + r[0] * 0.5 + gk * 0.7,
            e = io(gk),
            d = mix(0.62 + r[1] * 0.5, 0.12, e) * R0.ih;
          front.push({
            x: R0.x + Math.cos(a) * d * 1.15,
            y: R0.y + Math.sin(a) * d * 0.8,
            s: (40 + r[2] * 26) * z,
            a: io(seg(q, -0.06, 0.02)) * (1 - io(seg(q, 0.09, 0.19))),
            c: SLIDES[0].cells[j % 2],
            ...spin(r.slice(3, 9), e * 1.4, 1.2),
            bend: 0.8,
          });
        });
      for (const f of FIN) {
        const a = seg(q, ...f.at);
        if (a <= 0) continue;
        const g = fpos(f),
          e = glide(a),
          k = 1 - e,
          v = f.from || [0, 0.35],
          sc = 0.9 + 0.1 * e;
        const sw = Math.sin(t * 0.6 + f.i * 1.7) * 0.006 + v[0] * 0.05 * k;
        st.sprite(
          SLIDES[f.i].id,
          g.x + v[0] * g.ih * 0.5 * k + (f.i === 5 ? 0.03 * g.ih : 0),
          g.y + v[1] * g.ih * 0.5 * k + g.ih * 0.484 * (1 - sc),
          g.ih * 0.8 * sc,
          g.ih * sc,
          {
            alpha: io(seg(a, 0, 0.5)),
            blur: 0.01 * (1 - io(seg(a, 0, 0.55))),
            rot: sw,
          },
        );
      }
      st.petals(front);
      const b1 = el.big1,
        b2 = el.big2,
        i1 = io(seg(q, 0.5, 0.66)),
        o1 = io(seg(q, 0.78, 0.86)),
        i2 = io(seg(q, 0.84, 0.97));
      b1.style.opacity = i1 * (1 - o1);
      b1.style.transform = `translateY(${(((1 - i1) * 30 - o1 * 22) * u).toFixed(2)}px)`;
      b1.style.visibility = i1 * (1 - o1) > 0 ? "visible" : "hidden";
      b2.style.opacity = i2;
      b2.style.transform = `translateY(${((1 - i2) * 30 * u).toFixed(2)}px)`;
      b2.style.visibility = i2 > 0 ? "visible" : "hidden";
    };

    const progress = () =>
      clamp((sy - (L.top - L.h * 0.42)) / (L.pin + L.h * 0.42 - 60), -0.06, 1);

    const go = (d) => {
      if (state.intro !== null) return;
      if (state.tr) {
        state.queue = d;
        return;
      }
      const to = (state.cur + d + 6) % 6;
      if (reduced) {
        state.cur = to;
        return;
      }
      state.tr = { from: state.cur, to, dir: d, s: 0 };
    };

    const gather = () => {
      if (state.intro !== null) return;
      const b = L.top + L.pin;
      if (reduced) {
        window.scrollTo(0, b);
        return;
      }
      run = { t: last, d: 6.5, a: window.scrollY, b, e: 0 };
    };

    const frame = (ms) => {
      if (disposed) return;
      rafId = requestAnimationFrame(frame);
      if (!ready) return;
      const t = ms / 1000,
        raw = t - last;
      const dt = Math.min(0.05, raw);
      last = t;
      if (dt <= 0) return;

      if (raw < 0.2) {
        late += raw > 0.022 ? 1 : 0;
        if (++seen >= 90) {
          if (late > 18 && L.q > 0.75 && !state.tr && state.intro === null) {
            L.q *= 0.85;
            layout();
          }
          seen = late = 0;
        }
      }
      if (run) {
        const k = clamp((t - run.t) / run.d);
        window.scrollTo(0, mix(run.a, run.b, run.e ? k : io(k)));
        if (k >= 1) run = null;
      }
      if (state.intro !== null) {
        state.intro += dt;
        if (state.intro >= INTRO) {
          state.intro = null;
          stage.dropFbo();
        }
      }
      if (state.tr) {
        state.tr.s += dt;
        if (state.tr.s >= T) {
          state.cur = state.tr.to;
          state.tr = null;
          state.hold = 0;
          if (state.queue) {
            const d = state.queue;
            state.queue = 0;
            go(d);
          }
        }
      }
      const y = window.scrollY,
        k = 7.5;
      if (reduced) {
        sy = y;
      } else {
        const n = Math.ceil(dt / 0.004),
          h = dt / n;
        for (let i = 0; i < n; i++) {
          sv += (k * k * (y - sy) - 2 * k * sv) * h;
          sy += sv * h;
        }
        if (Math.abs(y - sy) < 0.05 && Math.abs(sv) < 1) {
          sy = y;
          sv = 0;
        }
      }
      if (
        !reduced &&
        !state.tr &&
        state.intro === null &&
        !state.drag &&
        sy < L.h * 0.3
      ) {
        state.hold += dt;
        if (state.hold >= HOLD) go(1);
      }
      const loop = reduced ? 0 : t;
      const s = Math.round(clamp(sy, 0, L.h) * L.d),
        hs = s < Math.round(L.h * L.d),
        fs = s > 0;
      heroSec.style.visibility = hs ? "visible" : "hidden";
      finaleSec.style.visibility = fs ? "visible" : "hidden";
      if (hs) {
        stage.oy = s;
        heroSec.style.transform = `translateY(${-s / L.d}px)`;
        renderHero(loop);
        renderText();
      }
      if (fs) {
        stage.oy = s - stage.c.height;
        finaleSec.style.transform = `translateY(${L.h - s / L.d}px)`;
        renderFinale(progress(), loop);
      }
    };

    const buildWords = () => {
      for (const s of SLIDES) {
        const c = document.createElement("canvas"),
          x = c.getContext("2d"),
          f = "italic 300 420px Newsreader";
        x.font = f;
        x.letterSpacing = "-8px";
        const m = x.measureText(s.word),
          wd = m.width;
        c.width = Math.ceil(wd + 160);
        c.height = 600;
        const y = c.getContext("2d");
        y.font = f;
        y.letterSpacing = "-8px";
        y.fillStyle = "#fff";
        y.fillText(s.word, 70, 420);
        c.inner = wd;
        c.wide = wd * 0.92;
        wordCanvas[s.id] = c;
      }
    };

    /* Event handlers */
    const onNext = () => go(1);
    const onPrev = () => go(-1);
    const onKey = (e) => {
      if (window.scrollY > L.h * 0.5) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    let sx = null,
      x0 = 0,
      y0 = 0;
    const onPointerDown = (e) => {
      if (e.target.closest("a,button")) return;
      sx = e.pointerId;
      x0 = e.clientX;
      y0 = e.clientY;
      state.drag = true;
    };
    const onPointerUp = (e) => {
      state.drag = false;
      if (e.pointerId !== sx) return;
      sx = null;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.2)
        go(dx < 0 ? 1 : -1);
    };
    const onPointerCancel = () => {
      sx = null;
      state.drag = false;
    };
    const onGatherClick = (e) => {
      e.preventDefault();
      gather();
    };
    const onCancelRun = () => {
      run = null;
    };

    const nextBtn = nextRef.current;
    const prevBtn = prevRef.current;
    const ctaLink = ctaRef.current;
    const hintLink = hintRef.current;

    const ro = new ResizeObserver(() => {
      if (
        stageEl.clientHeight !== L.h ||
        document.documentElement.clientWidth !== L.w
      )
        layout();
    });

    const boot = async () => {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      setText(0);
      stage = new Stage(canvas, images, wordCanvas);
      if (!stage.gl) return;
      layout();
      ro.observe(stageEl);

      await Promise.all([
        ...Object.entries(SRC).map(async ([k, f]) => {
          const i = new Image();
          i.crossOrigin = "anonymous";
          i.src = f;
          await i.decode();
          images[k] = i;
        }),
        ...[
          "300 40px Newsreader",
          "italic 300 40px Newsreader",
          '500 16px "Instrument Sans"',
        ].map((f) => document.fonts.load(f)),
      ]);
      if (disposed) return;

      buildWords();
      stage.load();

      nextBtn.addEventListener("click", onNext);
      prevBtn.addEventListener("click", onPrev);
      window.addEventListener("keydown", onKey);
      heroSec.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerCancel);
      ctaLink.addEventListener("click", onGatherClick);
      hintLink.addEventListener("click", onGatherClick);
      window.addEventListener("wheel", onCancelRun, { passive: true });
      window.addEventListener("touchstart", onCancelRun, { passive: true });

      // Pre-render each slide & finale once
      for (let i = 0; i < 6; i++) {
        state.cur = i;
        const k = state.intro;
        state.intro = null;
        renderHero(0);
        state.intro = k;
      }
      state.cur = 0;
      renderFinale(1, 0);
      renderFinale(-0.06, 0);

      await new Promise((r) => setTimeout(r, 60));
      if (disposed) return;
      last = performance.now() / 1000;
      ready = true;
      rafId = requestAnimationFrame(frame);
    };

    boot();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      nextBtn?.removeEventListener("click", onNext);
      prevBtn?.removeEventListener("click", onPrev);
      window.removeEventListener("keydown", onKey);
      heroSec?.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      ctaLink?.removeEventListener("click", onGatherClick);
      hintLink?.removeEventListener("click", onGatherClick);
      window.removeEventListener("wheel", onCancelRun);
      window.removeEventListener("touchstart", onCancelRun);
      stage?.dropFbo();
    };
  }, []);

  return (
    <main className="lw-main" ref={mainRef}>
      <div className="lw-stage" ref={stageElRef}>
        <canvas ref={canvasRef} aria-hidden="true" />

        <section
          className="lw-hero"
          id="bouquets"
          ref={heroSecRef}
          aria-roledescription="carousel"
          aria-label="Crochet bouquets"
        >
          <div className="lw-ui" ref={heroUiRef}>
            <div className="lw-copy" ref={copyRef}>
              <p className="lw-label" ref={labelRef}></p>
              <h1 className="lw-head" aria-live="polite">
                <span className="lw-ln">
                  <span ref={line0Ref}></span>
                </span>
                <span className="lw-ln">
                  <span ref={line1Ref}></span>
                </span>
                <span className="lw-ln">
                  <span ref={line2Ref}></span>
                </span>
              </h1>
              <p className="lw-line" ref={lineRef}></p>
              <a className="lw-cta" href="#gather" ref={ctaRef}>
                SEE THE COLLECTION
                <svg viewBox="0 0 22 12">
                  <path d="M1 6h20M16 1.500 21 6l-5 4.500" />
                </svg>
              </a>
            </div>

            <div className="lw-made">
              <p className="lw-label" ref={madeLabelRef}>
                COMPOSITION
              </p>
              <p className="lw-made-text" ref={madeRef}></p>
            </div>

            <div className="lw-foot">
              <p className="lw-count">
                <i ref={numRef}>01</i> / &nbsp;06
              </p>
              <div className="lw-arrows">
                <button aria-label="Previous bouquet" ref={prevRef}>
                  <svg viewBox="0 0 29 12">
                    <path d="M28 6H1M6 1.500 1 6l5 4.500" />
                  </svg>
                </button>
                <button aria-label="Next bouquet" ref={nextRef}>
                  <svg viewBox="0 0 29 12">
                    <path d="M1 6h27M23 1.500 28 6l-5 4.500" />
                  </svg>
                </button>
              </div>
              <a className="lw-hint" href="#gather" ref={hintRef}>
                SCROLL TO GATHER
              </a>
            </div>
          </div>

          <p className="lw-mark" ref={markRef} aria-hidden="true">
            Flora & Boom
          </p>
        </section>

        <section
          className="lw-finale"
          id="gather"
          ref={finaleSecRef}
          aria-label="All six bouquets"
        >
          <div className="lw-ui">
            <h2 className="lw-big" ref={big1Ref}>
              SIX BUNCHES.<i>Endless hugs.</i>
            </h2>
            <h2 className="lw-big" ref={big2Ref}>
              NEVER WILTS.<i>Always yours.</i>
            </h2>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Hero;
