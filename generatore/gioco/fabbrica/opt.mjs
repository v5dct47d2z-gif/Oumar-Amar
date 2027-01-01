import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {dedup,flatten,join,weld,simplify,prune,textureCompress,unpartition,palette} from '@gltf-transform/functions';import {MeshoptDecoder,MeshoptEncoder,MeshoptSimplifier} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';
await MeshoptDecoder.ready;await MeshoptEncoder.ready;await MeshoptSimplifier.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
// argv: in out triangoli texture errore
const jobs=JSON.parse(fs.readFileSync(process.argv[2]));
for(const[i,o,t,tx,er]of jobs){try{const d=await io.read(i);for(const e of d.getRoot().listExtensionsUsed())if(/meshopt|quant/i.test(e.extensionName))e.dispose();
 for(const a of d.getRoot().listAnimations())a.dispose();
 await d.transform(dedup(),flatten(),palette({min:3}),join({keepNamed:false}),weld());let n=0;for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives())n+=(p.getIndices()?.getCount()||0)/3;
 if(t&&n>t)await d.transform(simplify({simplifier:MeshoptSimplifier,ratio:t/n,error:er||.02,lockBorder:false}));
 let n2=0;for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives())n2+=(p.getIndices()?.getCount()||0)/3;
 await d.transform(prune(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[tx||512,tx||512],quality:82}),unpartition());await io.write(o,d);console.log(i,n|0,'->',n2|0,d.getRoot().listMaterials().map(m=>m.getName()+':'+m.getAlphaMode()).join(),fs.statSync(o).size>>10,'K')}catch(e){console.log('ERR',i,e.message)}}
