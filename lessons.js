// الشرح المفصل: each section = [title, explanation, complete runnable code]
const R = String.raw;
const L = {
javascript:{level:'مبتدئ',about:'لغة المتصفح الأساسية: تخلي الصفحة تتفاعل مع المستخدم، وبـ Node.js تشتغل على السيرفر كمان.',uses:['مواقع تفاعلية','سيرفرات وAPIs','تطبيقات موبايل بـ React Native'],s:[
['المتغيرات','const للقيمة اللي مش هتتغير، وlet للي هتتغير. ابدأ دايمًا بـ const.',R`const name = "Nova";
let score = 10;
score += 5;
console.log(name, score);`],
['الشروط','if تنفذ كود لو الشرط صحيح، وelse لو غير كده. استخدم === للمقارنة.',R`const age = 15;
if (age >= 18) console.log("adult");
else console.log("young");`],
['الحلقات','for تكرر الكود عدد مرات، وfor...of تمشي على عناصر مصفوفة.',R`for (let i = 1; i <= 3; i++) console.log("step", i);
for (const x of ["a", "b"]) console.log(x);`],
['الدوال','الدالة كود له اسم تناديه وقت ما تحتاج، وتقدر ترجّع قيمة بـ return.',R`const add = (a, b) => a + b;
console.log(add(2, 3));`]],project:'قائمة مهام (To-Do) تضيف وتمسح.',tip:'افتح Console في المتصفح وجرّب كل حاجة.'},
python:{level:'مبتدئ',about:'صياغتها قريبة من الإنجليزي وبتعتمد على المسافات في أول السطر لتحديد البلوكات.',uses:['ذكاء اصطناعي','تحليل بيانات','أتمتة وسيرفرات'],s:[
['المتغيرات','مش محتاج تحدد النوع، اكتب الاسم وقيمته على طول.',R`name = "Nova"
score = 10
score += 5
print(f"{name}: {score}")`],
['الشروط','if / elif / else، وكل بلوك لازم يبدأ بمسافة.',R`age = 15
if age >= 18:
    print("adult")
else:
    print("young")`],
['الحلقات','for مع range للعدّ، أو على أي قائمة.',R`for i in range(1, 4):
    print("step", i)`],
['الدوال','بتتعرّف بكلمة def.',R`def add(a, b):
    return a + b

print(add(2, 3))`]],project:'آلة حاسبة أو لعبة تخمين رقم.',tip:'خطأ المسافات (IndentationError) أشهر خطأ للمبتدئين.'},
lua:{level:'مبتدئ',about:'لغة صغيرة وسريعة بتتحط جوه برامج تانية، ومشهورة في الألعاب زي Roblox (بنسخة Luau).',uses:['سكربتات الألعاب','إضافات البرامج','الأنظمة المدمجة'],s:[
['المتغيرات','اكتب local دايمًا عشان المتغير ميبقاش عام.',R`local name = "Nova"
local score = 10
score = score + 5
print(name, score)`],
['الشروط','if ... then ... else ... end',R`local hp = 40
if hp > 50 then print("strong") else print("heal") end`],
['الحلقات','for رقمية، وipairs للقوائم. العدّ في Lua بيبدأ من 1.',R`for i = 1, 3 do print("step", i) end
for i, v in ipairs({"sword", "bow"}) do print(i, v) end`],
['الدوال','function ... end، والـ table هي أهم هيكل بيانات.',R`local function add(a, b) return a + b end
local p = { name = "Nova", level = add(2, 3) }
print(p.name, p.level)`]],project:'نظام نقاط وصحة للاعب.',tip:'النص بيتوصل بـ .. مش +.'},
typescript:{level:'متوسط',about:'JavaScript زائد أنواع بيانات، بتكتشف أخطاء كتير قبل التشغيل وبتتحول لـ JavaScript.',uses:['مشاريع ويب كبيرة','Angular وReact','سيرفرات Node'],s:[
['الأنواع','حدد نوع المتغير بعد النقطتين.',R`const name: string = "Nova";
let score: number = 10;
console.log(name, score);`],
['Interface','توصف شكل الكائن.',R`interface User { name: string; age?: number }
const u: User = { name: "Sara" };
console.log(u.name);`],
['الشروط والحلقات','زي JavaScript بالظبط.',R`const nums: number[] = [1, 2, 3, 4];
for (const n of nums) if (n % 2 === 0) console.log(n);`],
['الدوال','تحدد أنواع المدخلات والناتج.',R`function add(a: number, b: number): number { return a + b; }
console.log(add(2, 3));`]],project:'مدير مصروفات بأنواع واضحة.',tip:'اتعلم JavaScript الأول.'},
cpp:{level:'متقدم',about:'امتداد للغة C فيه الكائنات والقوالب، وبتديك تحكم عالي في الأداء.',uses:['محركات الألعاب','برامج سريعة','المسابقات البرمجية'],s:[
['المتغيرات','لازم تحدد النوع: int وdouble وstring.',R`#include <iostream>
#include <string>
int main() {
  std::string name = "Nova";
  int score = 10;
  std::cout << name << " " << score << "\n";
}`],
['الشروط','if / else بأقواس.',R`#include <iostream>
int main() {
  int age = 15;
  if (age >= 18) std::cout << "adult\n";
  else std::cout << "young\n";
}`],
['الحلقات','for على vector (مصفوفة مرنة).',R`#include <iostream>
#include <vector>
int main() {
  std::vector<int> v = {1, 2, 3};
  for (int x : v) std::cout << x << "\n";
}`],
['الدوال','تتعرف قبل استخدامها وبنوع رجوع.',R`#include <iostream>
int add(int a, int b) { return a + b; }
int main() { std::cout << add(2, 3) << "\n"; }`]],project:'نظام حساب بنكي بالكائنات.',tip:'استخدم vector وstring بدل المصفوفات اليدوية.'},
c:{level:'متوسط',about:'لغة صغيرة قريبة من العتاد، وأساس أنظمة تشغيل كتير. بتعلمك الذاكرة فعلًا.',uses:['أنظمة التشغيل','المتحكمات الدقيقة','المترجمات'],s:[
['المتغيرات','printf بتطبع باستخدام %d للأرقام و%s للنصوص.',R`#include <stdio.h>
int main(void) {
  int score = 10;
  printf("%s %d\n", "Nova", score);
  return 0;
}`],
['الشروط','الصفر معناه خطأ وأي رقم تاني صحيح.',R`#include <stdio.h>
int main(void) {
  int x = 7;
  printf(x % 2 ? "odd\n" : "even\n");
  return 0;
}`],
['الحلقات والمصفوفات','المصفوفة حجمها ثابت والعدّ من صفر.',R`#include <stdio.h>
int main(void) {
  int a[3] = {4, 5, 6};
  for (int i = 0; i < 3; i++) printf("%d\n", a[i]);
  return 0;
}`],
['المؤشرات','المؤشر متغير بيحفظ عنوان متغير تاني.',R`#include <stdio.h>
void twice(int *n) { *n *= 2; }
int main(void) {
  int x = 5;
  twice(&x);
  printf("%d\n", x);
  return 0;
}`]],project:'دفتر أرقام يحفظ في ملف.',tip:'متكتبش برا حدود المصفوفة.'},
csharp:{level:'متوسط',about:'لغة من مايكروسوفت كائنية ومنظمة، بتشتغل على .NET ومستخدمة في Unity.',uses:['ألعاب Unity','تطبيقات ويندوز','مواقع ASP.NET'],s:[
['المتغيرات','تقدر تستخدم var والنوع يتحدد لوحده.',R`using System;
class P { static void Main() {
  var name = "Nova"; int score = 10;
  Console.WriteLine($"{name}: {score}");
}}`],
['الشروط','if / else و switch.',R`using System;
class P { static void Main() {
  int hp = 40;
  Console.WriteLine(hp > 50 ? "strong" : "heal");
}}`],
['الحلقات','foreach على أي مجموعة.',R`using System;
class P { static void Main() {
  foreach (var x in new[] {1, 2, 3}) Console.WriteLine(x);
}}`],
['الدوال','الدوال جوه كلاس.',R`using System;
class P {
  static int Add(int a, int b) => a + b;
  static void Main() { Console.WriteLine(Add(2, 3)); }
}`]],project:'لعبة بسيطة في Unity.',tip:'أسماء الدوال بتبدأ بحرف كبير.'},
java:{level:'متوسط',about:'لغة كائنية بتشتغل على الآلة الافتراضية JVM، فنفس البرنامج يشتغل على أنظمة مختلفة.',uses:['أنظمة الشركات','سيرفرات Spring','Android'],s:[
['المتغيرات','كل متغير له نوع، وString بحرف كبير.',R`public class Main {
  public static void main(String[] args) {
    String name = "Nova"; int score = 10;
    System.out.println(name + " " + score);
  }
}`],
['الشروط','if / else.',R`public class Main {
  public static void main(String[] args) {
    int age = 15;
    System.out.println(age >= 18 ? "adult" : "young");
  }
}`],
['الحلقات','for-each على المصفوفات.',R`public class Main {
  public static void main(String[] args) {
    for (int x : new int[]{1, 2, 3}) System.out.println(x);
  }
}`],
['الدوال','تسمى methods وبتتكتب جوه الكلاس.',R`public class Main {
  static int add(int a, int b) { return a + b; }
  public static void main(String[] args) { System.out.println(add(2, 3)); }
}`]],project:'نظام مكتبة (كتب واستعارة).',tip:'اسم الملف لازم يطابق اسم الـ public class.'},
go:{level:'متوسط',about:'لغة من Google بسيطة وسريعة، وفيها goroutines لتشغيل مهام كتير مع بعض.',uses:['خدمات السحابة','APIs','أدوات سطر الأوامر'],s:[
['المتغيرات',':= تعرّف وتدي قيمة مرة واحدة.',R`package main
import "fmt"
func main() {
  name, score := "Nova", 10
  fmt.Println(name, score)
}`],
['الشروط','من غير أقواس حوالين الشرط.',R`package main
import "fmt"
func main() {
  if x := 7; x%2 == 0 { fmt.Println("even") } else { fmt.Println("odd") }
}`],
['الحلقات','مفيش غير for.',R`package main
import "fmt"
func main() {
  for i, v := range []string{"a", "b"} { fmt.Println(i, v) }
}`],
['الدوال','ممكن ترجّع أكتر من قيمة.',R`package main
import "fmt"
func div(a, b int) (int, int) { return a / b, a % b }
func main() { fmt.Println(div(7, 2)) }`]],project:'API صغير لقائمة مهام.',tip:'أي متغير مش مستخدم بيعمل خطأ.'},
rust:{level:'متقدم',about:'أداء قريب من C++ مع أمان للذاكرة يتفحص وقت الترجمة بنظام الملكية.',uses:['أنظمة','WebAssembly','أدوات سريعة'],s:[
['المتغيرات','ثابتة افتراضيًا، واكتب mut لو هتتغير.',R`fn main() {
    let mut score = 10;
    score += 5;
    println!("{}", score);
}`],
['الشروط','if بترجّع قيمة.',R`fn main() {
    let x = 7;
    let kind = if x % 2 == 0 { "even" } else { "odd" };
    println!("{}", kind);
}`],
['الحلقات','for على مدى أرقام.',R`fn main() {
    for i in 1..=3 { println!("step {}", i); }
}`],
['الملكية والاستعارة','& معناها استعارة من غير نقل الملكية.',R`fn size(s: &String) -> usize { s.len() }
fn main() {
    let s = String::from("Nova");
    println!("{} {}", s, size(&s));
}`]],project:'أداة تعد الكلمات في ملف.',tip:'اقرأ رسائل المترجم، بتشرح الحل.'},
php:{level:'مبتدئ',about:'لغة سيرفر منتشرة جدًا، وWordPress مبني بيها. المتغيرات بتبدأ بـ $.',uses:['مواقع ديناميكية','WordPress','Laravel'],s:[
['المتغيرات','النقطة بتوصل النصوص.',R`<?php
$name = "Nova";
$score = 10;
echo $name . " " . $score;`],
['الشروط','if / elseif / else.',R`<?php
$age = 15;
echo $age >= 18 ? "adult" : "young";`],
['الحلقات','foreach على المصفوفات.',R`<?php
foreach (["a", "b"] as $x) echo $x . "\n";`],
['الدوال','function واسم ومدخلات.',R`<?php
function add($a, $b) { return $a + $b; }
echo add(2, 3);`]],project:'فورم تسجيل ورسائل.',tip:'عمرك ما تحط مدخلات المستخدم في SQL مباشرة.'},
sql:{level:'مبتدئ',about:'لغة للتعامل مع قواعد البيانات: بتقول عايز إيه والمحرك يجيبه. عندك هنا جدول programming_languages جاهز.',uses:['تطبيقات ومواقع','تقارير','تحليل بيانات'],s:[
['SELECT','تختار الأعمدة من جدول.',R`SELECT name, language FROM programming_languages;`],
['WHERE','تفلتر الصفوف.',R`SELECT name FROM programming_languages
WHERE beginner_friendly = TRUE;`],
['التجميع','COUNT مع GROUP BY.',R`SELECT beginner_friendly, COUNT(*) AS total
FROM programming_languages
GROUP BY beginner_friendly;`],
['إنشاء وإضافة','CREATE وINSERT.',R`CREATE TABLE students (name TEXT, grade INTEGER);
INSERT INTO students VALUES ('Sara', 90), ('Omar', 85);
SELECT * FROM students ORDER BY grade DESC;`]],project:'قاعدة بيانات لمتجر صغير.',tip:'متنساش WHERE مع UPDATE وDELETE.'},
ruby:{level:'مبتدئ',about:'لغة مريحة في القراءة، وكل حاجة فيها كائن. مشهورة بإطار Rails.',uses:['مواقع Rails','سكربتات','أتمتة'],s:[
['المتغيرات','#{} بتحط المتغير جوه النص.',R`name = "Nova"
puts "Hi #{name}"`],
['الشروط','if ... else ... end',R`age = 15
puts(age >= 18 ? "adult" : "young")`],
['الحلقات','each وtimes.',R`[1, 2, 3].each { |n| puts n }
2.times { puts "go" }`],
['الدوال','def ... end وآخر قيمة بترجع لوحدها.',R`def add(a, b)
  a + b
end
puts add(2, 3)`]],project:'مدونة بـ Rails.',tip:'اتمرن في irb.'},
kotlin:{level:'متوسط',about:'لغة مختصرة وآمنة من أخطاء null، وهي المفضلة لتطوير Android.',uses:['Android','سيرفرات','تطبيقات متعددة المنصات'],s:[
['المتغيرات','val ثابت وvar متغير.',R`fun main() {
    val name = "Nova"
    var score = 10
    score += 5
    println("$name $score")
}`],
['الشروط','when بديل قوي لـ switch.',R`fun main() {
    val x = 7
    println(when { x % 2 == 0 -> "even"; else -> "odd" })
}`],
['الحلقات','for على مدى.',R`fun main() {
    for (i in 1..3) println(i)
}`],
['الأمان من null','? تسمح بالقيمة الفارغة و?: تدي بديل.',R`fun main() {
    val n: String? = null
    println(n?.length ?: 0)
}`]],project:'تطبيق ملاحظات Android.',tip:'استخدم val كل ما تقدر.'},
swift:{level:'متوسط',about:'لغة Apple الحديثة لتطبيقات iPhone وMac، وغالبًا مع SwiftUI.',uses:['iOS','macOS','watchOS'],s:[
['المتغيرات','let ثابت وvar متغير.',R`let name = "Nova"
var score = 10
score += 5
print("\(name) \(score)")`],
['الشروط','if / else.',R`let age = 15
print(age >= 18 ? "adult" : "young")`],
['الحلقات','for in.',R`for i in 1...3 { print(i) }`],
['Optionals','if let تفك القيمة بأمان.',R`let n: Int? = Int("42")
if let v = n { print(v) }`]],project:'تطبيق عدّاد بـ SwiftUI.',tip:'تجنب ! لفك الـ optional.'},
dart:{level:'مبتدئ',about:'لغة Google وراء Flutter: كود واحد لـ Android وiOS والويب.',uses:['تطبيقات Flutter','ويب','سطح المكتب'],s:[
['المتغيرات','var أو final.',R`void main() {
  final name = 'Nova';
  var score = 10;
  print('$name $score');
}`],
['الشروط','if / else.',R`void main() {
  var age = 15;
  print(age >= 18 ? 'adult' : 'young');
}`],
['الحلقات','for in على القوائم.',R`void main() {
  for (final x in [1, 2, 3]) print(x);
}`],
['الدوال','=> للدالة القصيرة.',R`int add(int a, int b) => a + b;
void main() => print(add(2, 3));`]],project:'تطبيق مصروفات بـ Flutter.',tip:'في Flutter كل حاجة Widget.'},
bash:{level:'متوسط',about:'لغة أوامر Linux، ممتازة لربط البرامج وأتمتة الملفات.',uses:['أتمتة','إدارة السيرفرات','CI/CD'],s:[
['المتغيرات','من غير مسافات حوالين =.',R`name="Nova"
echo "Hi $name"`],
['الشروط','المسافات جوه [ ] ضرورية.',R`x=7
if [ $((x % 2)) -eq 0 ]; then echo even; else echo odd; fi`],
['الحلقات','for ... do ... done',R`for i in 1 2 3; do echo "step $i"; done`],
['الدوال','المدخلات $1 و$2.',R`add() { echo $(($1 + $2)); }
add 2 3`]],project:'سكربت نسخ احتياطي.',tip:'حط المتغيرات بين علامتين تنصيص.'},
r:{level:'متوسط',about:'لغة للإحصاء والرسم البياني، والمتجهات (vectors) أساسها.',uses:['إحصاء','أبحاث','رسوم بيانية'],s:[
['المتغيرات','<- للإسناد.',R`x <- c(4, 8, 15)
print(mean(x))`],
['الشروط','if / else.',R`age <- 15
if (age >= 18) print("adult") else print("young")`],
['الحلقات','for على متجه.',R`for (i in 1:3) print(i)`],
['الدوال','function وآخر قيمة بترجع.',R`add <- function(a, b) a + b
print(add(2, 3))`]],project:'تحليل درجات فصل ورسمها.',tip:'العدّ بيبدأ من 1.'},
perl:{level:'متوسط',about:'قوية جدًا في معالجة النصوص بالتعبيرات النمطية.',uses:['تحليل ملفات السجل','إدارة الأنظمة','سكربتات قديمة'],s:[
['المتغيرات','$ لقيمة و@ لقائمة و% لقاموس.',R`use strict;
my $name = "Nova";
my @n = (1, 2, 3);
print "$name @n\n";`],
['الشروط','if / else.',R`my $x = 7;
print $x % 2 ? "odd\n" : "even\n";`],
['الحلقات','foreach.',R`foreach my $i (1..3) { print "$i\n"; }`],
['التعبيرات النمطية','=~ للبحث في نص.',R`my $s = "age: 15";
print "$1\n" if $s =~ /(\d+)/;`]],project:'سكربت يعد الأخطاء في ملف log.',tip:'ابدأ بـ use strict وuse warnings.'},
scala:{level:'متقدم',about:'تجمع الكائنية والوظيفية وبتشتغل على JVM، ومشهورة مع Apache Spark.',uses:['بيانات ضخمة','سيرفرات','أنظمة موزعة'],s:[
['المتغيرات','val ثابت وvar متغير.',R`object Main extends App {
  val name = "Nova"
  println(s"Hi $name")
}`],
['الشروط','match أقوى من switch.',R`object Main extends App {
  7 % 2 match { case 0 => println("even"); case _ => println("odd") }
}`],
['الحلقات','for على مدى.',R`object Main extends App {
  for (i <- 1 to 3) println(i)
}`],
['الدوال الوظيفية','map وfilter من غير تغيير القائمة الأصلية.',R`object Main extends App {
  println(List(1, 2, 3).filter(_ > 1).map(_ * 10))
}`]],project:'تحليل ملف بيانات.',tip:'فضّل القوائم غير القابلة للتغيير.'}
};
