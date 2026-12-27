import {readdirSync,readFileSync,writeFileSync} from"node:fs";
let name=readdirSync("/input")[0];
let text=readFileSync("/input/"+name)+"";
writeFileSync("/output/"+name.replace(".in",".out"),text.replace(/([^\n])([^\n])/gu,"$2$1"));
