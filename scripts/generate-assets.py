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

# Превью в новой визуальной системе «Цветной софт».
im = Image.new('RGB', (2400, 1260), '#FFFFFF')
d = ImageDraw.Draw(im)
def label(x,y,value,size=36,weight=500,color='#3B2528',family='GolosText'):
    d.text((x*2,y*2),value,font=font(family,size*2,weight),fill=color)
def panel(bounds,fill,r=28):
    d.rounded_rectangle(tuple(v*2 for v in bounds),r*2,fill=fill)
panel((38,34,72,68),'#FF794D',11)
label(87,31,'Диджиталка',34,700)
label(800,38,'by Евгения Лугинова',22,None,family='BadScript')
panel((32,104,803,595),'#FFF1E6',32)
panel((825,104,1168,338),'#42D1C5',28)
panel((825,358,1168,595),'#C1B7FF',28)
label(74,136,'Цифровое.',65,700)
label(74,204,'Прикладное.',65,700)
label(74,272,'Нескучное.',65,700)
label(78,373,'Авторские приложения и технологии',23)
label(78,405,'для реальной жизни.',23)
panel((76,483,475,541),'#FF794D',29)
label(103,494,'Выбрать приложение',25,600)
# Натуральные прозрачные 3D-ассеты; композиция OG создаётся отдельно от макета.
for file,bounds in [('soft-browser-cursor.webp',(824,99,1170,343)),('soft-folders-toggle.webp',(825,350,1170,603))]:
    picture=Image.open(ROOT/'assets/illustrations'/file).convert('RGBA')
    picture.thumbnail(((bounds[2]-bounds[0])*2,(bounds[3]-bounds[1])*2),Image.Resampling.LANCZOS)
    x=int((bounds[0]+bounds[2])*1-picture.width/2)
    y=int((bounds[1]+bounds[3])*1-picture.height/2)
    im.paste(picture,(x,y),picture)
im.resize((1200,630),Image.Resampling.LANCZOS).save(ROOT/'assets/og-cover.png',optimize=True)
print('Созданы PNG-иконки и новое OG-превью 1200×630.')
