local codes=require("bizic_codes")
local shift={A="ɑ",B="β",C="ɕ",D="ð",E="ɛ",F="ɸ",G="ɣ",H="ʰ",I="ɨ",J="ʑ",K="ʔ",L="ɬ",M="ɯ",N="ŋ",O="ɔ",P="ʉ",Q="ȵ",R="ɿ",S="ʂ",T="ʈ",U="ʊ",V="ə",W="ɤ",X="ħ",Y="ʕ",Z="ʐ"}
local digits={"¹","²","³","⁴","⁵"}
local mobile={za=1,zs=2,zd=3,zf=4,zg=5}
local vowels={}
for v in ("iyɨʉɯueəɤoɛɔæaɑɿ"):gmatch("[^\128-\191][\128-\191]*") do vowels[v]=true end
return function(s,seg)
 s=s:gsub(":([1-5])","%1")
 local buf,i={},1
 while i<=#s do
   local c,two,three=s:sub(i,i),s:sub(i,i+1),s:sub(i,i+2)
   local n=tonumber(c)
   if c=="~" then
     for j=#buf,1,-1 do
       if vowels[buf[j]] then buf[j]=buf[j].."̃";break end
     end
   elseif c=="|" or (c==":" and s:sub(i+1,i+1):match("[1-5]")) then
   elseif n then buf[#buf+1]=digits[n]
   elseif s:sub(i,i+1)=="zz" and mobile[s:sub(i+1,i+2)] then
     buf[#buf+1]=digits[mobile[s:sub(i+1,i+2)]]; i=i+2
   elseif #three==3 and codes[three] then buf[#buf+1]=codes[three];i=i+2
   elseif #two==2 and codes[two] then buf[#buf+1]=codes[two];i=i+1
   else buf[#buf+1]=shift[c] or codes[c] or c end
   i=i+1
 end
 if #buf>0 then yield(Candidate("ipa",seg.start,seg._end,table.concat(buf)," IPA")) end
end
