// Ciel, soleil et lumière de fin d'après-midi
import * as T from 'three';
export function luce(R, S, q) {
  const dir = new T.Vector3(-.62, .40, .48).normalize();
  const M = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { s: { value: dir } }, vertexShader: 'varying vec3 v;void main(){v=(modelMatrix*vec4(position,0.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform vec3 s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<6;i++){r+=a*n(p);p=p*2.07+vec2(1.7,9.2);a*=.5;}return r;}
void main(){vec3 d=normalize(v);float y=max(d.y,0.),k=max(dot(d,s),0.);vec3 c=mix(vec3(.96,.70,.46),vec3(.80,.66,.60),smoothstep(0.,.14,y));c=mix(c,vec3(.34,.47,.68),smoothstep(.10,.42,y));c=mix(c,vec3(.10,.22,.48),smoothstep(.4,1.,y));c=mix(c,vec3(1.,.66,.36),pow(k,5.)*.55*(1.-y*.7));
vec2 q=d.xz/(y+.22);float cl=smoothstep(.50,.80,fb(q*1.3+4.)+.10*fb(q*5.));vec3 cc=mix(vec3(1.,.80,.62),vec3(.66,.58,.62),smoothstep(.45,.95,fb(q*1.3+4.2)));cc+=vec3(.5,.28,.10)*pow(k,8.);c=mix(c,cc,cl*.8*smoothstep(.01,.12,y));c+=vec3(1.,.72,.40)*(pow(k,60.)*.5+pow(k,900.)*9.);gl_FragColor=vec4(c,1.);}` });
  const G = new T.Mesh(new T.SphereGeometry(40, 48, 24), M), E = new T.Scene(); E.add(G); const suolo = new T.Mesh(new T.CircleGeometry(40, 32), new T.MeshBasicMaterial({ color: 0x5a4a3c })); suolo.rotation.x = -Math.PI / 2; suolo.position.y = -2.2;
  const rt = new T.WebGLCubeRenderTarget(q.alto ? 1024 : 512, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); new T.CubeCamera(.1, 100, rt).update(R, E); S.background = rt.texture; E.add(suolo); const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(E, .02).texture; S.environmentIntensity = .62; pm.dispose();
  S.fog = new T.FogExp2(0xd9b190, .0026);
  const sole = new T.DirectionalLight(0xffcb94, 4.3); sole.castShadow = true; const r = q.ombra; Object.assign(sole.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 330 }); sole.shadow.mapSize.set(q.mappa, q.mappa); sole.shadow.bias = -.0003; sole.shadow.normalBias = .06; S.add(sole, sole.target); const cielo = new T.HemisphereLight(0xc4d2f0, 0x9a7558, .75); S.add(cielo);
  return { dir, sole, segui(x, z) { const p = r * 2 / q.mappa * 8; x = Math.round(x / p) * p; z = Math.round(z / p) * p; sole.target.position.set(x, 0, z); sole.position.set(x + dir.x * 170, dir.y * 170, z + dir.z * 170); sole.target.updateMatrixWorld(); } };
}
