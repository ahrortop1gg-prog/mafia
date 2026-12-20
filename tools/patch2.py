import sys,glob,re
src=sys.argv[1];dst=sys.argv[2]
s=open(src,encoding='utf-8').read()
def rep(a,b):
    global s
    assert a in s,a[:80];s=s.replace(a,b,1)
code=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('/home/claude/mafia_tools/locs*.js')))
NEW=[('casino','Казино','казино','buildCasino'),('library','Библиотека','библиотека','buildLibrary'),('ship','Корабль','корабль','buildShip'),('japan','Японский ресторан','японский ресторан','buildJapan'),('cellar','Винный погреб','винный погреб','buildCellar'),('mansion','Особняк','особняк','buildMansion'),('roof','Крыша небоскрёба','крыша небоскрёба','buildRoof')]
NEW=[n for n in NEW if 'function '+n[3]+'(' in code]
rep("  const LOCS = [\n",code+"\n  const LOCS = [\n")
rep("    { key: 'ruins', name: 'Заброшка', build: buildRuins },\n","    { key: 'ruins', name: 'Заброшка', build: buildRuins },\n"+''.join(f"    {{ key: '{k}', name: '{n}', build: {b} }},\n" for k,n,l,b in NEW))
rep("const LOCATIONS = ['клуб', 'мрачный офис', 'тюрьма', 'кладбище', 'заброшка'];","const LOCATIONS = ['клуб', 'мрачный офис', 'тюрьма', 'кладбище', 'заброшка'"+''.join(f", '{l}'" for k,n,l,b in NEW)+"];")
rep("const LOC_NAMES = ['Клуб', 'Мрачный офис', 'Тюрьма', 'Кладбище', 'Заброшка'];","const LOC_NAMES = ['Клуб', 'Мрачный офис', 'Тюрьма', 'Кладбище', 'Заброшка'"+''.join(f", '{n}'" for k,n,l,b in NEW)+"];")

rep("    this.bump();\n    this.phase = 'deal'; this.ready = new Set(); this.log = [];","    this.bump();\n    // локация выбирается один раз на всю игру; подряд не повторяется, пока не пройдут все\n    if (!this.locBag || !this.locBag.length) { this.locBag = LOCATIONS.map((x, i) => i); this.shuffle(this.locBag); if (this.locBag.length > 1 && this.locBag[this.locBag.length - 1] === this.loc) this.locBag.unshift(this.locBag.pop()); }\n    this.loc = this.locBag.pop();\n    this.phase = 'deal'; this.ready = new Set(); this.log = [];")
rep("this.say('Добро пожаловать в город. Роли розданы — посмотрите свою карту и никому её не показывайте.');","this.say('Добро пожаловать в город. ' + (this.settings.locations === false ? '' : `Сегодня встречаемся здесь: ${LOCATIONS[this.loc]}. `) + 'Роли розданы — посмотрите свою карту и никому её не показывайте.');")
rep("    const li = this.locIndex(), moved = this.day > 1 && li !== this.locIndex(this.day - 1);\n    const ms = this.say(`Ночь ${this.day}. ` + (moved ? `Мы переносимся: ${LOCATIONS[li]}. ` : '') + 'Город засыпает.');","    const ms = this.say(`Ночь ${this.day}. Город засыпает.`);")
a=s_find=None
i=s.index("  locIndex(day) {");j=s.index("\n  }\n",i)+5
s=s[:i]+"  locIndex() {\n    return this.settings.locations === false ? 0 : (this.loc || 0);\n  }\n"+s[j:]
rep("  // локация вокруг стола: меняется каждый раунд (ночь + день)","  // локация вокруг стола: одна на всю игру, меняется от игры к игре")
import re
s=re.sub(r"<span>Менять локацию каждый раунд <small class=\"muted\">[^<]*</small>",'<span>Новая локация в каждой игре <small class="muted">— 12 мест: клуб, казино, библиотека, корабль, особняк, крыша небоскрёба и другие</small>',s,count=1)
s=re.sub(r"<h3>Локации</h3><p>[^<]*</p>","<h3>Локации</h3><p>Каждая игра проходит в одном месте, а следующая — уже в другом. Всего 12 локаций: клуб, мрачный офис, тюрьма, кладбище, заброшка, казино, библиотека, корабль, японский ресторан, винный погреб, особняк и крыша небоскрёба. В настройках это можно выключить — тогда игра всегда идёт в клубе.</p>",s,count=1)

for kk,fn,ex in [('office','buildOffice','extraOffice'),('prison','buildPrison','extraPrison'),('ruins','buildRuins','extraRuins')]:
    rep("build: %s },"%fn,"build: () => %s(%s()) },"%(ex,fn))
open(dst,'w',encoding='utf-8').write(s);print('ok',len(NEW))
