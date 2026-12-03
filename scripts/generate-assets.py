"""Пересоздать PNG-иконки и OG-превью: python3 scripts/generate-assets.py.
Нужны Pillow и fontTools (только разработчику, не посетителям сайта).
Все рисунки оригинальные, построены из геометрических фигур и типографики.
"""
from pathlib import Path
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
import math

ROOT = Path(__file__).resolve().parents[1]
INK = '#242424'
PAPER = '#FAF4E8'
YELLOW = '#FFD84D'
CORAL = '#FF704F'

def font(name, size, weight=None):
    tt = TTFont(ROOT / 'assets/fonts' / (name + '.woff'))
    tt.flavor = None
    stream = BytesIO()
    tt.save(stream)
    stream.seek(0)
    f = ImageFont.truetype(stream, size)
    if weight:
        try: f.set_variation_by_axes([weight])
        except (OSError, ValueError): pass
    return f

def star(cx, cy, r, inner, count=5, rotation=-math.pi/2):
    return [(cx + (r if i%2==0 else inner)*math.cos(rotation+i*math.pi/count), cy+(r if i%2==0 else inner)*math.sin(rotation+i*math.pi/count)) for i in range(count*2)]

def icon(size, maskable=False):
    scale = 4
    im = Image.new('RGB', (size*scale, size*scale), YELLOW)
    d = ImageDraw.Draw(im)
    factor = size*scale/192
    # Поля maskable оставляют весь знак внутри безопасного круга.
    shrink = .74 if maskable else 1
    def pts(values): return [((x-96)*shrink*factor+size*scale/2, (y-96)*shrink*factor+size*scale/2) for x,y in values]
    d.polygon(pts([(57,44),(132,44),(132,131),(146,131),(146,163),(124,163),(124,150),(54,150),(54,163),(32,163),(32,131),(42,131),(50,105),(55,78)]),fill=INK)
    d.polygon(pts([(79,66),(109,66),(109,131),(66,131),(73,108),(77,86)]),fill=YELLOW)
    d.polygon(pts(star(153,39,23,10)),fill=CORAL)
    im.resize((size,size),Image.Resampling.LANCZOS).save(ROOT/'assets/icons'/f'{"icon-maskable" if maskable else "icon"}-{size}.png',optimize=True)

for size in [192,512]: icon(size)
icon(512,True)
im=Image.open(ROOT/'assets/icons/icon-192.png')
im.resize((180,180),Image.Resampling.LANCZOS).save(ROOT/'assets/icons/apple-touch-icon.png',optimize=True)

im = Image.new('RGB',(2400,1260),PAPER)
d = ImageDraw.Draw(im)
def box(bounds,fill,r=24): d.rounded_rectangle(tuple(v*2 for v in bounds),r*2,fill=fill,outline=INK,width=3)
def text(x,y,value,f,fill=INK): d.text((x*2,y*2),value,font=f,fill=fill,stroke_width=0)
d.line((100,126,2300,126),fill=INK,width=3)
text(50,26,'МЕСТО ДЛЯ ЦИФРОВОГО И ЧЕЛОВЕЧЕСКОГО',font('GolosText',25,500))
heading=font('Unbounded',142,800)
text(48,120,'ДИДЖИТАЛКА',heading)
text(698,223,'by Евгения Лугинова',font('BadScript',45))
text(52,307,'Цифровое. Прикладное.',font('GolosText',57,600))
text(52,345,'Нескучное.',font('GolosText',57,600))
d.polygon([(x*2,y*2) for x,y in star(1041,359,54,23,8)],fill=CORAL)
labels=[('Для блога','#FFD84D'),('Для жизни','#B7C7F8'),('Для настроения','#F3A9CB')]
x=52
for label,color in labels:
    f=font('GolosText',32,500)
    width=int(d.textlength(label,font=f)/2)+40
    box((x,432,x+width,478),color,23)
    text(x+20,443,label,f)
    x+=width+14
text(52,537,'Авторские приложения и технологии для реальной жизни',font('GolosText',34))
d.line((104,1190,2296,1190),fill=INK,width=3)
im.resize((1200,630),Image.Resampling.LANCZOS).save(ROOT/'assets/og-cover.png',optimize=True)
print('Созданы PNG 192, 512, maskable, Apple Touch 180 и OG 1200×630.')
