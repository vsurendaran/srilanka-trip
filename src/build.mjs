// node src/build.mjs [data.json] [out.html]
// expense: {date, what, cat, sub, cur, amount, inr?, by, split, bills?}
//   inr = rupees actually charged (else amount x rates[cur]); by = a person or a unit id
//   why = basis shown to readers; parts = [{what, amount, split, unit?, why?}] replaces split when a bill is shared item by item
//   split = "all" | ["Name", ...] equally | {"Name": shares}; bills = ["bills/x.jpg"] (redacted)
import fs from 'fs';
const at=p=>new URL(p,import.meta.url),[,,df,out]=process.argv;
const d=JSON.stringify(JSON.parse(fs.readFileSync(df||at('data.json'))));
fs.writeFileSync(out||at('../index.html'),fs.readFileSync(at('template.html'),'utf8').replace('__DATA__',()=>d.replace(/</g,'\\u003c')));
