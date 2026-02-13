import { beolvas, maiidojaras } from './idojaraskezeles.js';

async function main() {
  const lista = await beolvas('idojaras.csv');
  console.log('beolvasott napok:');
  lista.forEach(nap => console.log(nap.toString()));

  const mai = await maiidojaras();
  console.log('mai nap asatai:');
  console.log(mai.toString());
  lista.push(mai);

  let maxElem = lista[0];
  for (const elem of lista) {
    if (elem.maxHo > maxElem.maxHo) {
      maxElem = elem;
    }
  }
  console.log('a legmagasabb homersekletu nap:');
  console.log(maxElem.toString());
}

main().catch(err => {
  console.error('hiba:', err);
});




