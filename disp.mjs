import  fractalEngine from "./frac.mjs";
import { Terminal } from 'https://esm.sh/@xterm/xterm@6.0.0'; // Or from your local path

const term = new Terminal({
  disableStdin: true,
  cursorBlink: false,
  convertEol: true,
  cols: 192,
  rows: 108,
});
term.open(document.getElementById('term_text'));

fractalEngine().then((inst)=>{

  let timer = "INIT"

  document.addEventListener("click", function (event) {
  console.log("START" + inst['__stdout'].length)
  if(timer != "INIT")
      clearInterval(timer)

  let i = 0;
  timer = setInterval(() => {
    if (i >= inst['__stdout'].length) {
      clearInterval(timer);
      return;
    }
    term.write(inst['__stdout'][i++]);
    console.log(i)
  }, 41);
  });
})
