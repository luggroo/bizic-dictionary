local rules=require("bizic_codes")
local codes=rules.codes
local vowels={}
for v in rules.vowels:gmatch("[^\128-\191][\128-\191]*") do vowels[v]=true end
return function(s,seg)
 s=s:gsub(":([1-5])","%1")
 local buf,i={},1
 while i<=#s do
   local c,two,three=s:sub(i,i),s:sub(i,i+1),s:sub(i,i+2)
   if c=="~" then
     for j=#buf,1,-1 do
       if vowels[buf[j]] then buf[j]=buf[j].."̃";break end
     end
   elseif c=="|" then
   elseif #three==3 and codes[three] then buf[#buf+1]=codes[three];i=i+2
   elseif #two==2 and codes[two] then buf[#buf+1]=codes[two];i=i+1
   else buf[#buf+1]=codes[c] or c end
   i=i+1
 end
 if #buf>0 then yield(Candidate("ipa",seg.start,seg._end,table.concat(buf)," IPA")) end
end
