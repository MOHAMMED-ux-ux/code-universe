// lesson = [title, text, code, exercise]
const R = String.raw;
const wrap = body => `local ServerGameMain = {}\n\n${body}\n\nlocal Base = require("EnvLua.Core.WoWGameMain")\nreturn WoWClass(Base, nil, ServerGameMain)`;
const AREA = 'local AREA = CreativeInstance["ChallengeArea"] -- في المحرر: Copy ID\n';
const BANNER = 'local BANNER = CreativeInstance["BannerText"] -- في المحرر: Copy ID\n';
const HELLO = wrap(R`function ServerGameMain:OnStart()
    print("Hello, sandbox!")
end`);
const LIFE = wrap(R`function ServerGameMain:ctor()
    self.deaths = 0
    print("ctor")
end
function ServerGameMain:OnStart() print("OnStart") end
function ServerGameMain:OnGameStart() print("OnGameStart") end
function ServerGameMain:OnGameEnd() print("OnGameEnd") end
function ServerGameMain:OnDestroy() print("OnDestroy") end`);
const EVENTS = wrap(R`function ServerGameMain:ctor()
    self.deaths = 0
end
function ServerGameMain:OnGameStart()
    self:AddVPEvent(RcEventIdDefine.PlayerEnterGame, self.OnJoin, self)
    self:AddVPEvent(RcEventIdDefine.PlayerDie, self.OnDie, self)
end
function ServerGameMain:OnJoin(player)
    print("team =", PlayerAPI.GetPlayerTeamID(player))
end
function ServerGameMain:OnDie(player)
    self.deaths = self.deaths + 1
    print("deaths =", self.deaths)
end`);
const FILTER = AREA + wrap(R`function ServerGameMain:OnGameStart()
    self:AddVPEvent(RcEventIdDefine.TriggerAreaEnter, self.OnEnter, self, AREA)
    self:AddVPEvent(RcEventIdDefine.TriggerAreaLeave, self.OnLeave, self, AREA)
end
function ServerGameMain:OnEnter(area, player) print("دخل المنطقة") end
function ServerGameMain:OnLeave(area, player) print("خرج من المنطقة") end`);
const CUSTOM = wrap(R`function ServerGameMain:OnGameStart()
    self:AddCustomEvent("WaveCleared", self.OnWave, self)
    self:AddTimerOnce(2, function() self:PostCustomEvent("WaveCleared") end)
end
function ServerGameMain:OnWave() print("الموجة خلصت!") end`);
const TIMER = wrap(R`function ServerGameMain:OnGameStart()
    self.left = 5
    self:AddTimer(1, function()
        print("Countdown:", self.left)
        self.left = self.left - 1
    end, 5, 1)
    self:AddTimerOnce(6, function() print("Go!") end)
end`);
const UI = BANNER + wrap(R`function ServerGameMain:OnGameStart()
    CustomUIAPI.SetTextContent(nil, BANNER, "Match started!")
    self:AddTimerOnce(3, function()
        CustomUIAPI.SetTextContent(nil, BANNER, "Fight!")
    end)
end`);
const PLAYER = wrap(R`function ServerGameMain:OnGameStart()
    for _, ps in ipairs(CreativeGameAPI.GetAllPlayers(0, false)) do
        PlayerAPI.SetPlayerHealth(ps, 200)
        PlayerAPI.SetPlayerSpeedMul(ps, 1.5)
    end
end`);
const SOUND = 'local WIN = AssetRef["19_SoundPreset_1"] -- Copy Asset Reference\n' + wrap(R`function ServerGameMain:OnGameStart()
    local first = CreativeGameAPI.GetAllPlayers(0, false)[1]
    if not first then return end
    -- target, sound, duration, volume, allMap, mark, audience
    AudioAPI.PlayAudio(first, WIN, 3, 1.0, true, false, nil)
end`);
const PROJECT = AREA + BANNER + 'local GOAL = CreativeInstance["SpawnPoint"] -- Copy ID\n' + wrap(R`function ServerGameMain:ctor()
    self.timers = {} -- مؤقت لكل لاعب
end
function ServerGameMain:OnGameStart()
    self:AddVPEvent(RcEventIdDefine.TriggerAreaEnter, self.OnEnter, self, AREA)
    self:AddVPEvent(RcEventIdDefine.TriggerAreaLeave, self.OnLeave, self, AREA)
end
function ServerGameMain:OnEnter(area, player)
    -- تجاهل أي كائن مش لاعب، أو لاعب بدأ بالفعل
    if not PlayerAPI.GetPlayerLocation(player) or self.timers[player] then return end
    local left = 5
    CustomUIAPI.SetTextContent(player, BANNER, "Challenge: 5")
    self.timers[player] = self:AddTimer(1, function()
        left = left - 1
        if left > 0 then
            CustomUIAPI.SetTextContent(player, BANNER, "Challenge: " .. left)
        else
            self.timers[player] = nil
            CustomUIAPI.SetTextContent(player, BANNER, "You win!")
            PlayerAPI.TeleportPawn(player, DeviceAPI.GetDevicePosition(GOAL))
        end
    end, 5, 1)
end
function ServerGameMain:OnLeave(area, player)
    if not self.timers[player] then return end
    self:RemoveTimer(self.timers[player])
    self.timers[player] = nil
    CustomUIAPI.SetTextContent(player, BANNER, "Cancelled")
end`);
const lu = i => [LUA[i][0], LUA[i][2], LUA[i][4], LUA[i][5]];
const COURSE = [
['1. تجهيز المحرر',[
['تثبيت WOW Editor Pro','المحرر بيشتغل على ويندوز 10 64-bit أو أحدث.\nالمواصفات الموصى بيها: معالج i7-7700، كارت GTX 750، ومساحة 5GB.\nنزّل الـLauncher من الموقع الرسمي: pubgmobile.com/WOW_Editor\nعشان تدخل: من محرر ببجي في التليفون افتح الإعدادات، واختار Scan Authorization، وامسح QR.\nبعدها دوس Install Game ثم Start Game.','','ثبّت المحرر وسجّل دخول.'],
['أول خريطة','من Creation Lobby اختار Create، وبعدين قالب (template)، ودوس Create.\nمن Settings ثم Creation Information تقدر تغير الاسم والوصف والتاجز.\nاتعود على تحريك الكاميرا ووضع العناصر قبل ما تكتب كود.','','اعمل خريطة جديدة وحط فيها منطقة Trigger Area.'],
['ملفات السكربت','مجلد EnvLua فيه 3 أقسام:\nCore: تعريفات المحرك، للقراءة بس. لو اسم دالة مش موجود فيه، يبقى الدالة مش موجودة.\nPreset: أصوات ومؤثرات وحركات جاهزة.\nServer: كودك أنت، وأهم ملف ServerGameMain.lua.\nآخر سطرين (require و WoWClass) بيسجلوا الكلاس، متمسحهمش.\nاحفظ، اعمل Playtest، وشوف الرسائل في لوحة WOWHELPER LOG.',HELLO,'غيّر الرسالة وشوفها في اللوج.']]],
['2. أساسيات Lua',[1,2,3,4,5,6,7,8,9,10,11,12].map(lu)],
['3. دورة الماتش والأحداث',[
['دوال دورة الحياة','المحرك بينادي دوالك بالترتيب:\nctor: تجهّز متغيراتك بس، من غير أي API.\nOnStart: مرة واحدة بعد التجهيز، للاشتراكات.\nOnGameStart: الماتش بدأ، وهنا أغلب كود اللعب.\nOnGameEnd: النتيجة النهائية.\nOnDestroy: تنظيف، وغالبًا فاضية.\nالنقطتين : معناها إن self هو نفس الكائن في كل الدوال.',LIFE,'اعمل عداد في ctor واطبعه في OnGameEnd.'],
['الأحداث','الحدث لحظة المحرك بيعلنها: لاعب دخل، مات، دخل منطقة.\nبتشترك بـ self:AddVPEvent(رقم الحدث, الدالة, self).\nابعت الدالة من غير أقواس: self.OnDie مش self.OnDie().\nومتنساش self التالتة، من غيرها self جوه الدالة هيبقى nil.',EVENTS,'عدّ اللاعبين اللي دخلوا.'],
['فلترة الأحداث','أي مدخل زيادة بعد self بيبقى فلتر، زي رقم منطقة معينة. والصفر معناه كل المناطق.\nالرقم بتجيبه من لوحة PRESETS: كليك يمين على المنطقة ثم Copy ID، والصقه زي ما هو.',FILTER,'اطبع رسالة مختلفة للخروج، وفعّل خيار خروج اللاعب في المحاكي.'],
['أحداث من صنعك','تقدر تعمل حدث باسم من عندك عشان جزء في الكود يبلّغ جزء تاني.\nAddCustomEvent للاشتراك و PostCustomEvent للإرسال.',CUSTOM,'ابعت حدث BossDead بعد 4 ثواني.']]],
['4. أدوات اللعب',[
['المؤقتات','AddTimerOnce(ثواني, دالة) بتنفذ مرة.\nAddTimer(تأخير, دالة, عدد المرات, الفاصل). لو العدد nil تتكرر على طول.\nAddTimer بترجّع رقم تقدر توقف بيه المؤقت بـ RemoveTimer.',TIMER,'اعمل عد تنازلي من 10.'],
['الواجهة UI','CustomUIAPI.SetTextContent(اللاعب, العنصر, النص). لو اللاعب nil الرسالة للكل.\nSetWidgetVisible بتظهر العنصر أو تخفيه.\nرقم العنصر من PRESETS ثم Copy ID.',UI,'اعرض رسالة ترحيب وبعد 5 ثواني غيّرها.'],
['اللاعب','PlayerAPI فيه SetPlayerHealth و AddPlayerHealth و SetPlayerSpeedMul و TeleportPawn.\nالمواقع FVector بالسنتيمتر، وبتاخدها من دالة في المحرك مش بتعملها من الصفر.',PLAYER,'خلي السرعة ضعف العادي.'],
['الأصوات والمؤثرات (Presets)','الـPreset محتوى جاهز: صوت، مؤثر، حركة، أو Buff.\nCopy ID بيديك رقم العنصر، و Copy Asset Reference بيديك AssetRef.\nأي دالة بتشغّل محتوى محتاجة AssetRef، ولازم تسجّل الـpreset الأول من إضافة VSCode، وإلا مش هيحصل حاجة.',SOUND,'غيّر الصوت لـ 19_SoundPreset_2.']]],
['5. مشروع ونصايح',[
['مشروع: تحدي الانتقال','محتاج في المحرر: Trigger Area، وعنصر Text، و Spawn Point Device.\nاللاعب يدخل المنطقة فيبدأ عد 5 ثواني، ولو خرج يتلغي، ولو كمّل ينتقل لنقطة الوصول.\nكل لاعب له مؤقت لوحده في self.timers.\nغيّر الأسماء في أول الكود بالأرقام اللي تنسخها من المحرر.',PROJECT,'ضيف صوت عند الفوز.'],
['أخطاء شائعة','نسيت النقطتين : في تعريف الدالة.\nناديت الدالة بأقواس بدل ما تبعتها.\nاشتركت في حدث من ctor.\nعدد مدخلات الدالة مش مطابق للحدث.\nبعتّ رقم الـpreset بدل AssetRef.\nولو المشكلة مستمرة، اطبع print في كل خطوة وتابع اللوج.','','ارجع للمشروع وكسّره عمدًا وصلّحه.']]]];
const VIDEOS=[['nYd7j2rXaCU','تحميل WOW Editor Pro على الكمبيوتر','إنجليزي'],['D1V_6JMbnI4','إطلاق WOW Pro Editor للكمبيوتر','إنجليزي'],['QUoWW8aVoQw','إنشاء مود WOW خطوة بخطوة','عربي'],['fYSkDQHUYXE','مود 1v1v1v1','عربي'],['vN0cmMczSi4','البرمجة المرئية ومحرر الواجهة','إنجليزي'],['5Ojwwrcqu90','خريطة 3v3 بست جولات','إنجليزي']];
const QUIZ=[['أنهي دالة أنسب لبدء قواعد اللعب؟',['ctor','OnGameStart','OnDestroy'],1],['العدّ في قوائم Lua بيبدأ من؟',['0','1','-1'],1],['الصح في تمرير دالة لحدث؟',['self.OnDie()','self.OnDie','OnDie[]'],1],['عشان تشغل صوت تبعت؟',['AssetRef','رقم عادي','اسم الملف'],0],['SetTextContent ولاعب nil معناها؟',['خطأ','للكل','ولا حد'],1],['علامة "لا يساوي" في Lua؟',['!=','~=','<>'],1]];
