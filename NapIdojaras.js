class NapiIdojaras {
  constructor(nap, maxHo, minHo, leiras) {
    if (nap < 0 || nap > 6) {
      throw new Error('a nap legyen 0 es 6 kozott');
    }
    this.nap = nap;
    this.maxHo = Number(maxHo);
    this.minHo = Number(minHo);
    this.leiras = leiras;

    if (Number.isNaN(this.maxHo) || Number.isNaN(this.minHo)) {
      throw new Error('a homersekletnek szamnak kell lennie ');
    }
  }

  toString() {
    const napNevek = ['vasarnap', 'hetfo', 'kedd', 'szerda', 'csutortok', 'pentek', 'szombat'];
    return `${napNevek[this.nap]}: min=${this.minHo} C fok, max=${this.maxHo} C fok, időjárás=${this.leiras}`;
  }

}
export default NapiIdojaras;

