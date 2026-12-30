// lesson number in LUA -> [task, starter code, expected output, hint, solution]
const PR = {
1:['خلي الكود يطبع: 15','local score = 10\n-- زوّد 5 هنا\nprint(score)','15','اكتب: score = score + 5','local score = 10\nscore = score + 5\nprint(score)'],
2:['اطبع نوع القيمة "5"','local v = "5"\nprint(v)','string','استخدم type(v)','print(type("5"))'],
3:['اطبع باقي قسمة 17 على 5','print(17)','2','علامة الباقي %','print(17 % 5)'],
4:['اطبع الاسم بحروف كبيرة: NOVA','local name = "nova"\nprint(name)','NOVA','استخدم name:upper()','print(("nova"):upper())'],
5:['اطبع win لو النقط 50 أو أكتر، وإلا lose','local score = 70\n','win','if score >= 50 then ... else ... end','local score = 70\nif score >= 50 then print("win") else print("lose") end'],
6:['اطبع 1 و 2 و 3 بحلقة','-- اكتب for هنا\n','1\n2\n3','for i = 1, 3 do ... end','for i = 1, 3 do print(i) end'],
7:['اعمل دالة double ترجّع ضعف الرقم','-- اكتب الدالة هنا\n\nprint(double(8))','16','return n * 2','local function double(n) return n * 2 end\nprint(double(8))'],
8:['ضيف "bow" للقائمة','local items = {"sword"}\n\nprint(#items, items[2])','2 bow','table.insert(items, "bow")','local items = {"sword"}\ntable.insert(items, "bow")\nprint(#items, items[2])'],
9:['ضيف سعر 100 للعنصر','local item = { name = "car" }\n\nprint(item.name, item.price)','car 100','item.price = 100','local item = { name = "car" }\nitem.price = 100\nprint(item.name, item.price)']
};
const norm = s => s.trim().split('\n').map(l => l.trim().replace(/\s+/g, ' ')).join('\n');
