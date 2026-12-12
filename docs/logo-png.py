"""Draws the PNG versions of the logo (public/logo.svg) with Pillow: public/apple-touch-icon.png and
public/social-preview.png (1280x640, for the repo's social preview and the site's link previews).
The mark's shapes here match logo.svg: keep the two in step. Run from the repo root: python3 docs/logo-png.py"""
from PIL import Image, ImageDraw, ImageFont
ORANGE=(179,84,30,255); WHITE=(255,255,255,255)
LINES=(25,30,35,40,45,50)
def stem(c): return [(c-6,25),(c+3,25),(c+3,46),(c+6,46),(c+6,50),(c-6,50),(c-6,46),(c-3,46),(c-3,28.5),(c-6,28.5)]
def mark(size, ss=4):
    S=size*ss; k=S/64
    im=Image.new("RGBA",(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,S-1,S-1],radius=14*k,fill=ORANGE)
    for y in LINES:
        d.rectangle([10*k,(y-0.6)*k,54*k,(y+0.6)*k],fill=(214,152,118,255))
    for c in (24,40):
        d.ellipse([(c-3.6)*k,(17-3.6)*k,(c+3.6)*k,(17+3.6)*k],fill=WHITE)
        d.polygon([(x*k,y*k) for x,y in stem(c)],fill=WHITE)
    return im.resize((size,size),Image.LANCZOS)
bg=Image.new("RGBA",(180,180),(255,255,255,255)); bg.alpha_composite(mark(180))
bg.convert("RGB").save("public/apple-touch-icon.png")
# social preview 1280x640
W,H=1280,640
im=Image.new("RGBA",(W,H),(250,247,243,255)); d=ImageDraw.Draw(im)
m=mark(280); im.alpha_composite(m,(120,180))
serif=ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",112)
sans=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",34)
d.text((460,205),"Jazz Guitar",font=serif,fill=(29,29,31,255))
d.text((464,350),"Free, open-source lessons with notation,",font=sans,fill=(80,80,86,255))
d.text((464,398),"tab and a band that plays along",font=sans,fill=(80,80,86,255))
d.text((464,470),"nowheremanx.github.io/jazz-guitar",font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",26),fill=ORANGE)
d.rectangle([0,H-14,W,H],fill=ORANGE)
im.convert("RGB").save("public/social-preview.png")
