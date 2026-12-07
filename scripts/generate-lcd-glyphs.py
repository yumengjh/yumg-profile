from PIL import Image, ImageFont, ImageDraw
from pathlib import Path
from collections import defaultdict
import json
head = ["你好，我是鱼梦。", "HI, I’M YUMENG.", "鱼搭", "YUDA"]
copy = ["我做 Web 产品，","也探索 AI 的日常用法。","喜欢打磨交互，","也做有用的 AI 工具。","I build web products","and useful AI tools.","I build for the web","and make AI tools.","在做：鱼搭 / AI 衣柜","YUDA / AI WARDROBE", "An AI wardrobe", "to find and style clothes.", "Find and style", "your clothes.", "我的 AI 数字衣柜。", "搜衣物、搭穿搭。", "打开鱼搭", "OPEN YUDA"]
small = ["YUMG / PROFILE", "@yumengjh", "YUMG / PROJECT", "< PROFILE", "< 返回简介", "01 / 02", "02 / 02"]
table = defaultdict(dict)
for size,lines in [(16,head),(13,copy),(9,small)]:
 for c in sorted(set(''.join(lines))):
  cjk=ord(c)>=0x3000
  width=size if cjk else (size*3//5+1 if c!=' ' else size//3+1)
  font=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'%('Bold' if size==16 else 'Regular'),size,index=2) if cjk else ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf',size)
  im=Image.new('L',(width,size))
  xx,yy,_,_=font.getbbox(c,anchor='ls')
  ImageDraw.Draw(im).text((0,min(size-1,round(size*.86))),c,font=font,fill=255,anchor='ls')
  path=[]
  for y in range(size):
   x=0
   while x<width:
    if im.getpixel((x,y)) < (88 if cjk else 102):
     x+=1;continue
    start=x
    while x<width and im.getpixel((x,y)) >= (88 if cjk else 102): x+=1
    path.append('M%d %dh%dv1h-%dz'%(start,y,x-start,x-start))
  table[size][c]=[width,''.join(path)]
out='// One-bit glyph masks for the two LCD faces; Noto Sans CJK and DejaVu Sans Mono.\n'
out+='export const lcdGlyphs: Record<number, Record<string, [number, string]>> = '+json.dumps(table,ensure_ascii=False,separators=(',',':'))+';\n'
Path('src/components/card-lab/lcd-glyphs.ts').write_text(out)
