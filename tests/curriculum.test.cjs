const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");
const data=html.slice(html.indexOf("const courses="),html.indexOf("const lessons="));
const courses=new Function(data+";return courses")();
const ids=new Set();let count=0;
for(const c of courses){assert.ok(c.id&&c.name&&c.lessons.length);for(const l of c.lessons){assert.ok(l.id&&l.title&&l.goal&&l.concept&&l.example);assert.ok(!ids.has(l.id),"Duplicate lesson ID "+l.id);ids.add(l.id);for(const q of l.questions){assert.equal(q.length,4);assert.ok(Array.isArray(q[1])&&q[1].length>=2);assert.ok(Number.isInteger(q[2])&&q[2]>=0&&q[2]<q[1].length);assert.ok(q[3]);count++}}}
assert.equal(courses.length,10);assert.ok(ids.size>=40);assert.ok(count>=120);console.log(ids.size+" lessons, "+count+" questions validated");
