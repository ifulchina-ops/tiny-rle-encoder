f=require('fs')
n=f.readdirSync('/input')[0]
s=f.readFileSync('/input/'+n,'utf8').replace(/.*\n/,'')
f.writeFileSync('/output/'+n.slice(0,-3)+'.out',s.replace(/(.)\1*/g,(m,c)=>m.length+c))