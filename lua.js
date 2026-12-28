// Full Lua course: [titleAr, titleEn, textAr, textEn, code, exerciseAr, exerciseEn]
const LUA = (()=>{const R=String.raw;return [
['مقدمة: إيه هي Lua؟','What is Lua?','Lua لغة صغيرة وسريعة اتعملت في البرازيل سنة 1993.\nاستخدامها الأشهر إنها تتحط جوه برنامج تاني عشان تتحكم فيه: سكربتات الألعاب، والإضافات، والأجهزة الصغيرة. و Roblox بيستخدم نسخة منها اسمها Luau.\nprint هي دالة الطباعة. السطر اللي يبدأ بـ -- تعليق مش بيتنفذ.','Lua is a small, fast language created in Brazil in 1993.\nIt is mostly embedded inside other programs: game scripts, plugins, small devices. Roblox uses a dialect called Luau.\nprint writes output. A line starting with -- is a comment.',R`-- this is a comment
print("Hello, Lua!")
print("2 + 3 =", 2 + 3)`,'اطبع اسمك وسنك في سطرين.','Print your name and age on two lines.'],
['المتغيرات','Variables','المتغير اسم بتحفظ فيه قيمة.\nاكتب local قبله، وساعتها يبقى موجود في البلوك ده بس. من غير local يبقى عام (global) وممكن يتغير من أي مكان ويعمل أخطاء صعبة.\nتقدر تدي أكتر من قيمة في سطر واحد، وتبدّل متغيرين من غير متغير تالت.','A variable is a name that holds a value.\nWrite local so it only exists in the current block. Without local it is global and can be changed anywhere.\nYou can assign several values at once and swap without a temporary.',R`local name, score = "Nova", 10
score = score + 5
print(name, score)
local a, b = 1, 2
a, b = b, a
print(a, b)`,'اعمل متغيرين وبدّل قيمهم.','Create two variables and swap them.'],
['أنواع البيانات','Data types','الأنواع الأساسية: nil (مفيش قيمة)، boolean، number، string، function، table.\nدالة type بتقولك نوع أي قيمة.\nفي الشروط: nil و false بس هما الخطأ. حتى الصفر والنص الفاضي يعتبروا صح.','Main types: nil, boolean, number, string, function, table.\ntype() tells you the type.\nOnly nil and false are falsy; 0 and "" are true.',R`print(type(nil), type(true), type(3.5))
print(type("hi"), type({}), type(print))
if 0 then print("0 is true in Lua") end`,'اعرف نوع القيمة "5" والقيمة 5.','Check the type of "5" and 5.'],
['العمليات الحسابية والمقارنة','Operators','حساب: + - * / و // للقسمة الصحيحة و % للباقي و ^ للأس.\nمقارنة: == و ~= (لا يساوي، مش !=) و < > <= >=.\nمنطق: and و or و not. تقدر تستخدم or عشان تدي قيمة افتراضية.','Math: + - * / // % ^.\nComparison: == ~= < > <= >= (not equal is ~=).\nLogic: and, or, not. Use or for default values.',R`print(7 / 2, 7 // 2, 7 % 2, 2 ^ 3)
print(5 ~= 3)
local nick = nil
print(nick or "Guest")`,'احسب مساحة دايرة نصف قطرها 4.','Compute the area of a circle of radius 4.'],
['النصوص (Strings)','Strings','بتوصل النصوص بـ .. ، و # بتجيب الطول.\nفيه مكتبة string: upper و lower و sub (قص) و find (بحث) و format (تنسيق) و gsub (استبدال).\ntostring و tonumber للتحويل بين النص والرقم.','Join with .. and get length with #.\nThe string library has upper, lower, sub, find, format and gsub.\nConvert with tostring and tonumber.',R`local s = "Code Universe"
print(#s, s:upper(), s:sub(1, 4))
print(string.format("%s has %d letters", s, #s))
print((s:gsub("Code", "Lua")))
print(tonumber("42") + 1)`,'اطبع أول 3 حروف من اسمك بحروف كبيرة.','Print the first 3 letters of your name in uppercase.'],
['الشروط','Conditions','if شرط then ... elseif ... else ... end\nمتنساش then بعد الشرط و end في الآخر. و elseif كلمة واحدة.\nLua مفيهاش switch، فبنستخدم elseif أو table.','if cond then ... elseif ... else ... end\nDo not forget then and end. elseif is one word.\nThere is no switch; use elseif or a table.',R`local hp = 40
if hp > 70 then
  print("strong")
elseif hp > 30 then
  print("careful")
else
  print("heal now")
end`,'اطبع تقدير درجة (ممتاز، جيد، راسب).','Print a grade label for a score.'],
['الحلقات','Loops','for i = البداية, النهاية, الخطوة (الخطوة اختيارية وممكن تبقى سالبة).\nwhile بتكرر طول ما الشرط صح.\nrepeat ... until بتنفذ مرة على الأقل وتقف لما الشرط يبقى صح.\nbreak بتخرج من الحلقة.','for i = start, stop, step (step is optional, may be negative).\nwhile repeats while true.\nrepeat ... until runs at least once.\nbreak leaves a loop.',R`for i = 10, 2, -4 do print(i) end
local n = 1
while n <= 3 do print("while", n); n = n + 1 end
repeat n = n - 1 until n == 0
print("done", n)`,'اطبع جدول ضرب 7.','Print the 7 times table.'],
['الدوال','Functions','الدالة كود له اسم تستدعيه وقت ما تحب.\nممكن ترجّع أكتر من قيمة مرة واحدة.\nالـ ... معناها عدد غير محدد من المدخلات.\nالدوال في Lua قيم عادية، تقدر تخزنها أو تبعتها لدالة تانية.','A function is reusable named code.\nIt can return several values.\n... takes any number of arguments.\nFunctions are values you can store or pass around.',R`local function minmax(a, b)
  if a < b then return a, b end
  return b, a
end
print(minmax(9, 4))
local function sum(...)
  local t = 0
  for _, v in ipairs({...}) do t = t + v end
  return t
end
print(sum(1, 2, 3, 4))`,'دالة ترجّع مجموع وحاصل ضرب رقمين.','Return both the sum and product of two numbers.'],
['الجداول كقوائم','Tables as lists','الـ table هو هيكل البيانات الوحيد في Lua، وبيشتغل كقائمة وقاموس وكائن.\nالعدّ بيبدأ من 1.\ntable.insert بتضيف، table.remove بتمسح، table.sort بترتب، table.concat بتدمج في نص.\nipairs بتمشي على العناصر بالترتيب وتقف عند أول nil.','table is the only data structure: list, dictionary and object.\nIndexes start at 1.\nUse table.insert, remove, sort and concat.\nipairs walks in order and stops at the first nil.',R`local items = {"sword", "bow"}
table.insert(items, "apple")
table.remove(items, 1)
table.sort(items)
print(#items, table.concat(items, ", "))
for i, v in ipairs(items) do print(i, v) end`,'رتّب 5 أرقام واطبع أكبرهم.','Sort 5 numbers and print the largest.'],
['الجداول كقواميس','Tables as dictionaries','بتخزن مفتاح وقيمة.\np.name هي نفسها p["name"].\npairs بتمشي على كل المفاتيح، لكن ترتيبها مش مضمون.\nعشان تمسح مفتاح خليه nil.','Store keys and values.\np.name equals p["name"].\npairs visits every key in no guaranteed order.\nSet a key to nil to delete it.',R`local p = { name = "Nova", level = 3 }
p.coins = 50
p.level = p.level + 1
for k, v in pairs(p) do print(k, v) end
p.coins = nil
print(p.coins)`,'اعمل جدول لعبة فيه اسمها وسعرها.','Make a table for a game with name and price.'],
['النطاق و Closures','Scope and closures','المتغير المحلي بيتشاف جوه البلوك اللي اتعرف فيه بس.\nلو دالة جوه دالة استخدمت متغير من برة، بتفضل فاكراه حتى بعد ما الدالة الأولى تخلص. ده اسمه closure ومفيد للعدادات وحفظ الحالة.','A local is visible only inside its block.\nAn inner function keeps access to outer locals after the outer one returns. This is a closure, useful for keeping state.',R`local function counter()
  local n = 0
  return function() n = n + 1; return n end
end
local c = counter()
print(c(), c(), c())`,'اعمل عداد بينقص من 10.','Make a countdown closure from 10.'],
['Metatables والكائنات','Metatables and OOP','metatable جدول بيغير سلوك جدول تاني.\n__index بيقول لـ Lua تدور فين لو المفتاح مش موجود، وبيها بنعمل كلاسات.\nالنقطتين : بتبعت الكائن نفسه كأول مدخل اسمه self.','A metatable changes how a table behaves.\n__index says where to look for missing keys, which gives us classes.\n: passes the object itself as self.',R`local Player = {}
Player.__index = Player
function Player.new(name)
  return setmetatable({name = name, hp = 100}, Player)
end
function Player:hit(d) self.hp = self.hp - d end
local p = Player.new("Nova")
p:hit(30)
print(p.name, p.hp)`,'ضيف دالة heal للاعب.','Add a heal method.'],
['التعامل مع الأخطاء','Error handling','error بترمي خطأ، و assert بترمي خطأ لو الشرط غلط.\npcall بتشغل دالة بأمان: بترجّع true ونتيجتها، أو false ورسالة الخطأ، من غير ما البرنامج يقف.','error raises; assert raises when a check fails.\npcall runs a function safely and returns success plus result or message.',R`local function div(a, b)
  assert(b ~= 0, "divide by zero")
  return a / b
end
print(pcall(div, 10, 2))
print(pcall(div, 1, 0))`,'اتأكد إن المدخل رقم قبل الحساب.','Assert the input is a number.'],
['Coroutines','Coroutines','الـ coroutine دالة تقدر توقفها في النص وتكملها بعدين.\nyield بتوقف وترجّع قيمة، و resume بتكمّل.\nمفيدة في الألعاب للأحداث اللي على مراحل، زي كلام شخصية.','A coroutine can pause and continue later.\nyield pauses, resume continues.\nHandy for staged game events such as dialogue.',R`local talk = coroutine.create(function()
  coroutine.yield("Hello")
  coroutine.yield("Need help?")
  return "Bye"
end)
for i = 1, 3 do
  local _, line = coroutine.resume(talk)
  print(line)
end`,'اعمل coroutine بترجّع 3 أرقام.','Yield three numbers from a coroutine.'],
['مشروع: معركة بسيطة','Project: a mini battle','اجمع اللي اتعلمته: جدول للاعب وللوحش، دالة للضربة، وحلقة لحد ما حد يخسر.\nاقرا الكود سطر سطر، وبعدين غيّر الأرقام وشوف مين يكسب.\nفي مشاريع أكبر بتقسم الكود على ملفات وتستدعيها بـ require.','Combine it all: tables for hero and monster, an attack function and a loop.\nRead it line by line, then change the numbers.\nLarger projects split code into files loaded with require.',R`local hero = {name = "Nova", hp = 50, atk = 12}
local slime = {name = "Slime", hp = 40, atk = 8}
local function attack(a, b)
  b.hp = math.max(0, b.hp - a.atk)
  print(a.name .. " hits " .. b.name .. " -> " .. b.hp)
end
local a, b = hero, slime
while hero.hp > 0 and slime.hp > 0 do
  attack(a, b)
  a, b = b, a
end
print((hero.hp > 0 and hero.name or slime.name) .. " wins")`,'ضيف جرعة علاج تتستخدم مرة واحدة.','Add a one-use healing potion.']
];})();
// Deeper explanation shared by the other languages, by lesson position
const DEEP=[
['المتغير زي علبة عليها اسم. اختار أسماء واضحة، وراقب نوع القيمة اللي جواها.','A variable is a named box. Pick clear names and watch the type it holds.'],
['الشرط بيتقيّم لصح أو خطأ، والبرنامج يختار طريق واحد. رتّب الشروط من الأخص للأعم.','A condition is true or false and picks one path. Order checks from specific to general.'],
['الحلقة محتاجة بداية وشرط وقوف وخطوة. لو شرط الوقوف ماتحققش البرنامج مش هيخلص.','A loop needs a start, a stop condition and a step, or it never ends.'],
['خلي كل دالة تعمل حاجة واحدة، واديها اسم يوضح وظيفتها.','Give each function one job and a name that says what it does.'],
['القوائم والقواميس بتجمع بيانات كتير تحت اسم واحد بدل متغيرات منفصلة.','Collections group many values under one name.'],
['توقّع الغلط: مدخلات خطأ أو ملف مش موجود، واعرض رسالة مفهومة.','Expect bad input or missing files and show a clear message.']];
