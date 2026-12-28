// A small teaching imitation of the editor runtime. Not the real engine.
const MOCK = `
local raw=print
print=function(...) local t={} for i=1,select('#',...) do t[i]=tostring((select(i,...))) end raw(table.concat(t," ")) end
local player=setmetatable({},{__tostring=function() return "Player1" end})
local subs,custom,timers,now,nextId={}, {}, {}, 0, 0
RcEventIdDefine={PlayerEnterGame=20002,PlayerDie="die",TriggerAreaEnter=70000,TriggerAreaLeave="leave"}
CreativeInstance=setmetatable({},{__index=function(_,k) return k end})
AssetRef=CreativeInstance
local function log(...) print("  [محاكاة]", ...) end
PlayerAPI={GetPlayerTeamID=function() return 1 end,GetPlayerLocation=function() return {X=0,Y=0,Z=0} end,
 SetPlayerHealth=function(p,v) log(p,"الصحة =",v) end,AddPlayerHealth=function(p,v) log(p,"صحة +",v) end,
 SetPlayerSpeedMul=function(p,v) log(p,"السرعة x",v) end,TeleportPawn=function(p) log(p,"انتقل") end}
CustomUIAPI={SetTextContent=function(p,_,t) log("شاشة",p or "الكل",":",t) end,SetWidgetVisible=function(p,_,v) log("ظهور العنصر:",v) end}
AudioAPI={PlayAudio=function(_,id) log("صوت",id) return 1 end}
DeviceAPI={GetDevicePosition=function() return {X=1,Y=1,Z=1} end}
CreativeGameAPI={GetAllPlayers=function() return {player} end,GetAllAlivePlayers=function() return {player} end}
local Base={}
function Base:AddVPEvent(id,f,caller) subs[id]=function(...) f(caller,...) end end
function Base:AddCustomEvent(n,f,caller) custom[n]=function() f(caller) end end
function Base:PostCustomEvent(n) if custom[n] then custom[n]() end end
function Base:AddTimer(delay,f,count,gap) nextId=nextId+1 timers[nextId]={at=now+delay,f=f,left=(count and count>0) and count or -1,gap=gap or delay} return nextId end
function Base:AddTimerOnce(delay,f) return self:AddTimer(delay,f,1) end
function Base:RemoveTimer(id) timers[id]=nil end
require=function() return Base end
WoWClass=function(base,_,cls) return setmetatable(cls,{__index=base}) end
`;
const driver = leave => `
if type(game)~="table" then return end
local function call(n,...) if game[n] then game[n](game,...) end end
local function fire(id,...) if subs[id] then subs[id](...) end end
call("ctor") call("OnStart") call("OnGameStart")
fire(20002,player) fire(70000,"area",player)
local left=false
for t=1,20 do
  now=t
  if ${leave} and t==3 and not left then left=true fire("leave","area",player) end
  local ids={} for id in pairs(timers) do ids[#ids+1]=id end table.sort(ids)
  for _,id in ipairs(ids) do
    local x=timers[id]
    if x and x.at<=now then
      print("⏱ ثانية "..t)
      x.left=x.left-1 x.at=x.at+math.max(x.gap,1)
      if x.left==0 then timers[id]=nil end
      x.f(1)
    end
  end
end
fire("die",player) call("OnGameEnd") call("OnDestroy")
`;
const simulate = (code, leave) => /ServerGameMain/.test(code) ? MOCK + 'local game=(function()\n' + code + '\nend)()\n' + driver(!!leave) : code;
