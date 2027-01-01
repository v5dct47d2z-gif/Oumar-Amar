// Ciel bleu, plein soleil d'été et couleurs vives
import * as T from 'three';
// Rendu des couleurs : lumineux, contrasté et un peu plus saturé que l'ACES de three.js (à appeler avant de créer les matières)
export function colori(R) { T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', 'vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float g = dot( color, vec3( .2126, .7152, .0722 ) ); color = max( vec3( 0. ), mix( vec3( g ), color, 1.16 ) ); return clamp( color * ( 2.51 * color + .03 ) / ( color * ( 2.43 * color + .59 ) + .14 ), 0., 1. ); }'); R.toneMapping = T.CustomToneMapping; R.toneMappingExposure = .98; }
export function luce(R, S, q) {
  const dir = new T.Vector3(-.58, .74, .46).normalize();
  const M = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { s: { value: dir } }, vertexShader: 'varying vec3 v;void main(){v=(modelMatrix*vec4(position,0.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform vec3 s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<6;i++){r+=a*n(p);p=p*2.07+vec2(1.7,9.2);a*=.5;}return r;}
void main(){vec3 d=normalize(v);float y=max(d.y,0.),k=max(dot(d,s),0.);vec3 c=mix(vec3(.62,.80,.98),vec3(.32,.58,.94),smoothstep(0.,.16,y));c=mix(c,vec3(.11,.34,.80),smoothstep(.10,.45,y));c=mix(c,vec3(.045,.19,.60),smoothstep(.4,1.,y));c+=vec3(.55,.48,.34)*pow(k,7.)*.45;
vec2 q=d.xz/(y+.22);float cl=smoothstep(.55,.80,fb(q*1.3+4.)+.10*fb(q*5.));vec3 cc=mix(vec3(1.55,1.52,1.46),vec3(.92,1.,1.14),smoothstep(.50,.98,fb(q*1.3+4.2)));c=mix(c,cc,cl*.9*smoothstep(.02,.15,y));c+=vec3(1.,.92,.74)*(pow(k,90.)*.7+pow(k,1100.)*14.);gl_FragColor=vec4(c,1.);}` });
  const G = new T.Mesh(new T.SphereGeometry(40, 48, 24), M), E = new T.Scene(); E.add(G); const suolo = new T.Mesh(new T.CircleGeometry(40, 32), new T.MeshBasicMaterial({ color: 0xb39c7c })); suolo.rotation.x = -Math.PI / 2; suolo.position.y = -2.2;
  const rt = new T.WebGLCubeRenderTarget(q.alto ? 1024 : 512, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); new T.CubeCamera(.1, 100, rt).update(R, E); S.background = rt.texture; E.add(suolo); const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(E, .02).texture; S.environmentIntensity = .75; pm.dispose();
  S.fog = new T.FogExp2(0xb9dcf4, q.alto ? .0020 : .0030);
  const sole = new T.DirectionalLight(0xffe9c4, 6.6); sole.castShadow = true; const r = q.ombra; Object.assign(sole.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 330 }); sole.shadow.mapSize.set(q.mappa, q.mappa); sole.shadow.bias = -.0003; sole.shadow.normalBias = .06; S.add(sole, sole.target); const cielo = new T.HemisphereLight(0xf1efec, 0xe8cfae, 2.5); S.add(cielo);
  return { dir, sole, segui(x, z) { const p = r * 2 / q.mappa * 8; x = Math.round(x / p) * p; z = Math.round(z / p) * p; sole.target.position.set(x, 0, z); sole.position.set(x + dir.x * 170, dir.y * 170, z + dir.z * 170); sole.target.updateMatrixWorld(); } };
}
