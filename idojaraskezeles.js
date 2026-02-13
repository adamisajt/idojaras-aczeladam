import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { readFile } from 'node:fs/promises';
import NapiIdojaras from './NapIdojaras.js';

export async function maiidojaras() {
  const rl = readline.createInterface({ input, output });

  try {
    const min = await rl.question('mai minimum homerseklet (C fok): ');
    const max = await rl.question('mai maximum homerseklet (C fok): ');
    const leiras = await rl.question('mai idojaras(napos,esős,ködös,felhős)): ');

    const ma = new Date().getDay(); 
    const napi = new NapiIdojaras(ma, max, min, leiras);
    return napi;
  } finally {
    rl.close();
  }
}

export async function beolvas(fajlnev = 'idojaras.csv') {
  const tartalom = await readFile(fajlnev, { encoding: 'utf-8' });
  const sorok = tartalom.split('\n').map(s => s.trim()).filter(s => s.length > 0);

   const lista = [];

  for (let i = 1; i < sorok.length; i++) {
    const sor = sorok[i];
    const darabok = sor.split(';'); 
    if (darabok.length < 4) continue;

    const nap = Number(darabok[0]);
    const maxHo = Number(darabok[1]);
    const minHo = Number(darabok[2]);
    const leiras = darabok[3];

    const napi = new NapiIdojaras(nap, maxHo, minHo, leiras);
    lista.push(napi);
  }

    return lista;
}



