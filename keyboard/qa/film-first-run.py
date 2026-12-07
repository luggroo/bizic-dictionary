import subprocess as sp, xml.etree.ElementTree as ET, time, re, pathlib
out=pathlib.Path('keyboard/build/guide-movie')
pkg='biz.tujia.ime'
def adb(*args):
 return sp.check_output(['adb',*args],text=True).strip()
def shell(*args):return adb('shell',*args)
def tree():
 shell('uiautomator','dump','/data/local/tmp/intro.xml')
 return ET.fromstring(shell('cat','/data/local/tmp/intro.xml'))
def box(n): return tuple(map(int,re.findall(r'-?\d+',n.get('bounds',''))))
def find(text=None,id=None,has=None,wait=18):
 until=time.monotonic()+wait
 while time.monotonic()<until:
  try:
   t=tree()
   for n in t.iter('node'):
    if text and text not in (n.get('text'),n.get('content-desc')): continue
    if has and has not in (n.get('text','')+' '+n.get('content-desc','')): continue
    if id and not n.get('resource-id','').endswith(':id/'+id): continue
    return n
  except (ET.ParseError,sp.SubprocessError):pass
  time.sleep(.15)
 raise AssertionError((text,id,has,[n.get('text') for n in tree().iter('node') if n.get('text')]))
def touch(n):
 x,y,r,b=box(n);shell('input','tap',str((x+r)//2),str((y+b)//2))
def pic(name):
 (out/(name+'.png')).write_bytes(sp.check_output(['adb','exec-out','screencap','-p']))
def anchored_to(button):
 t=tree()
 action=next(n for n in t.iter('node') if n.get('class')=='android.widget.Button' and n.get('text')==button)
 panel=next(n for n in t.iter('node') if n.get('resource-id','').endswith(':id/guide_panel'))
 a,b=box(action),box(panel)
 assert 0<=b[1]-a[3]<=28 and b[0] < (a[0]+a[2])/2 < b[2],(a,b)
 msg(f'{button} button {a}, nearby tooltip {b}')
def sticky_notice(caption, filename):
 before=box(find(text=caption))
 last=before
 for attempt in range(6):
  shell('input','swipe','44','850','44','270','280')
  time.sleep(.5)
  first=box(find(text=caption))
  if first==last and first[1]<before[1]:break
  last=first
 else:raise AssertionError(('Notice did not pin',before,first))
 pic(filename)
 for i in range(5):shell('input','swipe','44','260','44','950','180')
 time.sleep(.45)
 assert box(find(text=caption))==before
 msg(f'{caption} header {before[1]}, pinned {first[1]}, restored')
def launch(activity):
 shell('am','start','-W','-a','android.intent.action.MAIN','-c','android.intent.category.LAUNCHER','-n',pkg+'/.'+activity)
def msg(s):
 print(s,flush=True)
 with (out/'checks.txt').open('a') as f:print(s,file=f)
def present(step,total):return find(has=f'{step}/{total} ')
def no_overlap(step,total):
 present(step,total)
 t=tree()
 def rect(id):return box(next(n for n in t.iter('node') if n.get('resource-id','').endswith(':id/'+id)))
 editor,guide=rect('trial_editor'),rect('guide_panel')
 assert (editor[3]<=guide[1] or guide[3]<=editor[1]) and editor[3]-editor[1]>55,(editor,guide)
 msg(f'{step}/{total} editor {editor}, guide {guide}')
def stop_movie():
 shell('pkill','-INT','screenrecord')
 movie.wait(timeout=15)
 adb('pull','/sdcard/intro.mp4',str(out/'intro.mp4'))
adb('install','/tmp/guide-input/academy.apk')
def fresh():
 shell('cmd','locale','set-app-locales',pkg,'--user','0','--locales','zh-CN')
 launch('LearningActivity')
 touch(find(id='privacy_accept'))
 find(has='需要土家语输入法吗')
 assert 'LearningActivity' in shell('dumpsys','window','windows')
fresh()
recording=sp.Popen(['adb','shell','screenrecord','--time-limit','150','--bit-rate','2800000','/sdcard/entry.mp4'])
pic('home-invitation')
touch(find(text='暂时不用'))
find(has='启用土家语输入法');time.sleep(1)
assert not any('需要土家语输入法吗' in (n.get('text','')+n.get('content-desc','')) for n in tree().iter('node'))
shell('input','keyevent','KEYCODE_BACK');time.sleep(1);launch('LearningActivity');find(has='启用土家语输入法')
assert not any('需要土家语输入法吗' in (n.get('text','')+n.get('content-desc','')) for n in tree().iter('node'))
assert pkg not in shell('settings','get','secure','enabled_input_methods')
pic('reader-after-later');msg('Declining stays on reader home and persists after restart.')
touch(find(has='启用土家语输入法'));find(has='需要土家语输入法吗')
touch(find(has='启用土家语输入法'));entry=find(text='毕兹辞谱')
shell('input','keyevent','KEYCODE_BACK');find(has='需要土家语输入法吗')
msg('Cancelling system enable returns to the invitation.')
touch(find(text='去启用'));entry=find(text='毕兹辞谱')
_,top,_,bottom=box(entry)
switches=[n for n in tree().iter('node') if n.get('checkable')=='true' and box(n)[1]<(top+bottom)//2<box(n)[3]]
touch(max(switches,key=lambda n:box(n)[2]))
for i in range(3):
 time.sleep(.6)
 if pkg in shell('settings','get','secure','enabled_input_methods'):break
 touch(find(id='button1',wait=5))
assert pkg in shell('settings','get','secure','enabled_input_methods')
shell('input','keyevent','KEYCODE_BACK')
find(has='要换到土家语键盘')
pic('guided-after-enable');touch(find(text='关闭教程'));find(has='土家语键盘尚未选中')
pic('home-after-enable');msg('Home enable opens Android settings. On success the tutorial starts at keyboard selection, and closing it restores reader home.')

shell('pkill','-INT','screenrecord');recording.wait(timeout=15)
adb('pull','/sdcard/entry.mp4',str(out/'reader-entry.mp4'))
