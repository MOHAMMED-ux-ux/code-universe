// Two extra lessons per language + one challenge. [titleAr, titleEn, code]
const M = (()=>{const R=String.raw;const cw=b=>`object Main extends App {\n${b}\n}`;
const jv=b=>`public class Main {\n  public static void main(String[] args) throws Exception {\n${b}\n  }\n}`;
const cs=b=>`using System;\nusing System.Collections.Generic;\nclass P { static void Main() {\n${b}\n}}`;
const go=(i,b)=>`package main\nimport (${i})\nfunc main() {\n${b}\n}`;
return {
javascript:[R`const items = ["pen", "book"];
items.push("bag");
const user = { name: "Sara", items };
console.log(user.items.length, items.map(x => x.toUpperCase()));`,R`try {
  JSON.parse("{bad");
} catch (e) {
  console.log("Error:", e.name);
}`],
python:[R`items = ["pen", "book"]
items.append("bag")
user = {"name": "Sara", "items": items}
print(len(user["items"]), [x.upper() for x in items])`,R`try:
    print(10 / 0)
except ZeroDivisionError:
    print("cannot divide by zero")`],
lua:[R`local items = {"pen", "book"}
table.insert(items, "bag")
print(#items, table.concat(items, ", "))`,R`local ok, err = pcall(function() error("boom") end)
print(ok, err)`],
typescript:[R`const items: string[] = ["pen", "book"];
items.push("bag");
console.log(items.map(x => x.toUpperCase()));`,R`function parse(t: string): number | null {
  const n = Number(t);
  return Number.isNaN(n) ? null : n;
}
console.log(parse("5"), parse("x"));`],
cpp:[R`#include <iostream>
#include <map>
#include <string>
int main() {
  std::map<std::string, int> age{{"Sara", 20}, {"Omar", 22}};
  for (auto& p : age) std::cout << p.first << " " << p.second << "\n";
}`,R`#include <iostream>
#include <stdexcept>
int main() {
  try { throw std::runtime_error("boom"); }
  catch (const std::exception& e) { std::cout << e.what() << "\n"; }
}`],
c:[R`#include <stdio.h>
struct user { const char *name; int age; };
int main(void) {
  struct user u = {"Sara", 20};
  printf("%s %d\n", u.name, u.age);
  return 0;
}`,R`#include <stdio.h>
int main(void) {
  FILE *f = fopen("missing.txt", "r");
  if (!f) { puts("cannot open file"); return 0; }
  fclose(f);
  return 0;
}`],
csharp:[cs(`  var age = new Dictionary<string, int> { ["Sara"] = 20 };
  foreach (var p in age) Console.WriteLine($"{p.Key} {p.Value}");`),cs(`  try { int.Parse("x"); }
  catch (FormatException) { Console.WriteLine("not a number"); }`)],
java:[jv(`    var list = new java.util.ArrayList<String>();
    list.add("pen"); list.add("book");
    System.out.println(list.size() + " " + list);`),jv(`    try { Integer.parseInt("x"); }
    catch (NumberFormatException e) { System.out.println("not a number"); }`)],
go:[go('"fmt"',`  age := map[string]int{"Sara": 20}
  age["Omar"] = 22
  fmt.Println(age)`),go('"fmt"; "strconv"',`  if _, err := strconv.Atoi("x"); err != nil {
    fmt.Println("error:", err)
  }`)],
rust:[R`use std::collections::HashMap;
fn main() {
    let mut v = vec![1, 2];
    v.push(3);
    let mut age = HashMap::new();
    age.insert("Sara", 20);
    println!("{:?} {:?}", v, age);
}`,R`fn main() {
    match "x".parse::<i32>() {
        Ok(n) => println!("{}", n),
        Err(e) => println!("error: {}", e),
    }
}`],
php:[R`<?php
$age = ["Sara" => 20, "Omar" => 22];
foreach ($age as $name => $a) echo "$name $a\n";`,R`<?php
try { throw new Exception("boom"); }
catch (Exception $e) { echo $e->getMessage(); }`],
sql:[R`SELECT name FROM programming_languages
ORDER BY name DESC
LIMIT 3;`,R`CREATE TABLE u (id INTEGER, name TEXT);
CREATE TABLE o (user_id INTEGER, item TEXT);
INSERT INTO u VALUES (1, 'Sara');
INSERT INTO o VALUES (1, 'book');
SELECT u.name, o.item FROM u JOIN o ON o.user_id = u.id;`],
ruby:[R`age = { "Sara" => 20 }
age["Omar"] = 22
age.each { |n, a| puts "#{n} #{a}" }`,R`begin
  Integer("x")
rescue ArgumentError
  puts "not a number"
end`],
kotlin:[R`fun main() {
    val age = mutableMapOf("Sara" to 20)
    age["Omar"] = 22
    println(age)
}`,R`fun main() {
    try { "x".toInt() }
    catch (e: NumberFormatException) { println("not a number") }
}`],
swift:[R`var age = ["Sara": 20]
age["Omar"] = 22
for (n, a) in age { print(n, a) }`,R`enum Oops: Error { case boom }
do { throw Oops.boom }
catch { print("error: \(error)") }`],
dart:[R`void main() {
  final age = {'Sara': 20};
  age['Omar'] = 22;
  print(age);
}`,R`void main() {
  try { int.parse('x'); }
  on FormatException { print('not a number'); }
}`],
bash:[R`items=("pen" "book")
items+=("bag")
echo "` + '${#items[@]} ${items[@]}' + R`"`,R`if ! cat missing.txt 2>/dev/null; then
  echo "cannot open file"
fi`],
r:[R`items <- list(name = "Sara", age = 20)
print(items$name)
print(sapply(1:3, function(x) x^2))`,R`r <- tryCatch(stop("boom"), error = function(e) conditionMessage(e))
print(r)`],
perl:[R`my %age = (Sara => 20, Omar => 22);
for my $n (sort keys %age) { print "$n $age{$n}\n"; }`,R`eval { die "boom\n" };
print "error: $@" if $@;`],
scala:[cw(`  val age = Map("Sara" -> 20, "Omar" -> 22)
  println(age)`),cw(`  val r = scala.util.Try("x".toInt)
  println(r.getOrElse(0))`)]
};})();
const CH=[['اطبع الأرقام من 1 لـ 10، ومكان كل رقم زوجي اكتب كلمة even.','Print 1 to 10, writing "even" instead of each even number.'],['اعمل دالة ترجّع أكبر رقم في قائمة.','Write a function that returns the largest number in a list.'],['اعكس كلمة من غير دالة جاهزة.','Reverse a word without a built-in reverse.']];
const CHSQL=['أنشئ جدول كتب، ضيف 3 صفوف، واعرض الأغلى.','Create a books table, add 3 rows, and show the most expensive one.'];
