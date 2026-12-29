import {createRequire} from 'node:module';
const require=createRequire(new URL('../h/b/',import.meta.url));
require('esbuild').buildSync({entryPoints:['b/glass.js'],bundle:true,minify:true,format:'iife',globalName:'Glass',legalComments:'eof',outfile:process.argv[2],logLevel:'error',nodePaths:['../h/b/node_modules']});console.log('стекло собрано');
