f=require('fs')
n=f.readdirSync('/input')[0]
s=(f.readFileSync('/input/'+n)+'').replace(/.*\n/,'')
f.writeFileSync('/output/'+n.slice(0,-3)+'.out',s.replace(/(.)\1*/g,m=>m.length+m[0]))