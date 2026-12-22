"""Pull the deck's images (→ WebP) and videos (→ small H.264 MP4, muted, plus a poster) into public/.
Usage: python scripts/extract-deck.py "<deck.pptx>" "<ffmpeg path>" [asset names to pull only those]
"""
import io, os, subprocess, sys, tempfile, zipfile
from PIL import Image

IMG = {  # deck media → site asset (max edge px). Numbering of "Thums Up 50 SRK Kochi - Black Red.pptx" (22 Dec, 55 visible slides).
    'image6.jpeg': ('cr-nischay-malhan', 600),
    'image9.jpeg': ('cr-abhishek-malhan', 600),
    'image7.jpeg': ('cr-prajakta-koli', 600),
    'image8.jpeg': ('cr-kusha-kapila', 600),
    'image10.jpeg': ('cr-anubhav-bassi', 600),
    'image13.jpeg': ('cr-rj-mahvash', 600),
    'image11.png': ('cr-ruhee-dosani', 600),
    'image12.jpeg': ('cr-rj-princy-parikh', 600),
    'image14.jpeg': ('cr-rida-tharana', 600),
    'image15.jpeg': ('cr-karan-sonawane', 600),
    'image16.jpeg': ('cr-viraj-ghelani', 600),
    'image17.jpeg': ('cr-prakhar-gupta', 600),
    'image18.jpeg': ('cr-rahul-dua', 600),
    'image19.jpeg': ('cr-sakshi-shivdasani', 600),
    'image21.jpeg': ('cr-aarush-bhola', 600),
    'image22.jpeg': ('cr-abhijit-kain', 600),
    'image23.jpeg': ('cr-funcho', 600),
    'image20.jpeg': ('cr-danny-pandit', 600),
    'image24.jpeg': ('cr-vishnu-kaushal', 600),
    'image25.jpeg': ('cr-dharna-durga', 600),
    'image26.jpeg': ('cr-agu-stanley', 600),
    'image27.jpeg': ('cr-niharicka-singh', 600),
    'image28.jpeg': ('cr-sharanya-nambiar', 600),
    'image29.jpeg': ('cr-rajat-sood', 600),
    'image30.jpeg': ('cr-vishakha-divesh', 600),
    'image31.jpeg': ('cr-sameeksha-takke', 600),
    'image33.jpeg': ('cr-srishti-dixit', 600),
    'image32.jpeg': ('cr-aaditya-kulshreshth', 600),
    'image34.jpeg': ('cr-vrushali-jawale', 600),
    'image36.jpeg': ('cr-agasthya-shah', 600),
    'image35.png': ('cr-srishti-garg', 600),
    'image39.png': ('cr-vriddhi-patwa', 600),
    'image38.png': ('cr-naina-bee', 600),
    'image37.jpeg': ('cr-ansh-chopra', 600),
    'image42.jpeg': ('cr-ashish-chanchlani', 600),
    'image40.jpeg': ('cr-ranveer-brar', 600),
    'image43.jpeg': ('cr-hanumankind', 600),
    'image44.png': ('cr-mumbaiker-nikhil', 600),
    'image45.jpeg': ('cr-leo-saqib', 600),
    'image46.jpeg': ('cr-akash-malhotra', 600),
    'image47.jpeg': ('cr-priyanka-kochchar', 600),
    'image49.jpeg': ('cr-anmol-raina', 600),
    'image48.png': ('cr-vishakha-fulsunge', 600),
    'image52.jpeg': ('cr-prathamesh-maulingkar', 600),
    'image51.png': ('cr-sharanya-iyer', 600),
    'image50.jpeg': ('cr-erika-packard', 600),
    'image53.png': ('cr-akshada-patil', 600),
    'image54.png': ('cr-trevon-dias', 600),
    'image56.jpeg': ('host-rohan-joshi', 600),
    'image55.png': ('host-raunaq-rajjani', 600),
    'image58.jpeg': ('act-reble', 900),
    'image59.png': ('vr-01', 1920),
    'image60.png': ('vr-02', 1920),
    'image61.png': ('vr-03', 1920),
    'image62.png': ('vr-04', 1920),
    'image63.png': ('vr-05', 1920),
    'image64.jpeg': ('vr-06', 1920),
    'image65.png': ('vr-07', 1920),
    'image66.png': ('vr-08', 1920),
    'image67.png': ('vr-09', 1920),
    'image68.jpeg': ('vr-10', 1920),
    'image69.png': ('toofani-hammer', 1400),
    'image73.jpeg': ('immersive', 1600),
    'image74.png': ('feel-hero', 2200),
    'image75.png': ('feel-wind', 1200),
    'image76.png': ('feel-smoke', 1200),
    'image77.png': ('feel-pyro', 1200),
    'image78.png': ('feel-lights', 1200),
    'image79.png': ('pack-levitate', 1672),
    'image80.jpeg': ('pack-sip', 1104),
    'image81.png': ('kit-collectible', 700),
    'image82.jpeg': ('kit-box', 900),
    'image85.jpeg': ('act-krsna', 900),
    'image86.jpeg': ('act-dabzee', 900),
    'image87.png': ('look-tunnel', 1300),
    'image89.png': ('look-desk', 1600),
    'image88.png': ('look-icebox', 1600),
    'image91.png': ('act-chair', 900),
    'image92.png': ('act-billboard', 900),
    'image90.jpeg': ('act-wall', 900),
    'image94.jpeg': ('game-reflex', 1600),
}
VID = {  # deck video → site asset
    'media1.mp4': 'act-reble', 'media2.mp4': 'in-ad-1', 'media3.mp4': 'in-ad-2',
    'media4.mp4': 'act-krsna', 'media5.mp4': 'act-dabzee', 'media6.mp4': 'game-run',
}
CROP = {}
# seconds cut off the start: Ranveer's ad (in-ad-1) runs 48 frames ahead of the creator version (in-ad-2); trimmed,
# the two are the same length and match cut for cut, so they play side by side frame by frame (client, 23 Dec)
TRIM = {'in-ad-1': 1.92}
POSTER_AT = {}  # seconds; else 0.5

def main(pptx, ffmpeg, only=()):
    z = zipfile.ZipFile(pptx)
    for src, (name, edge) in IMG.items():
        if only and name not in only:
            continue
        im = Image.open(io.BytesIO(z.read('ppt/media/' + src)))
        im = im.convert('RGBA')
        if im.getextrema()[3][0] == 255:  # opaque: drop the alpha; cut-outs keep their transparency
            im = im.convert('RGB')
        im.thumbnail((edge, edge))
        im.save(f'public/img/{name}.webp', 'WEBP', quality=80, method=6)
    print(len(only) or len(IMG), 'images (or fewer)')
    with tempfile.TemporaryDirectory() as tmp:
        for src, name in VID.items():
            if only and name not in only:
                continue
            raw = os.path.join(tmp, src)
            open(raw, 'wb').write(z.read('ppt/media/' + src))
            out = f'public/video/{name}.mp4'
            # ≤ 1280 on the long edge, H.264 for every browser, no audio (they play muted), fast start
            vf = (f'trim=start={TRIM[name]},setpts=PTS-STARTPTS,' if name in TRIM else '') + CROP.get(name, '') + "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))'"
            subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-i', raw, '-vf', vf, '-c:v', 'libx264', '-crf', '28',
                            '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', out], check=True)
            subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-ss', str(POSTER_AT.get(name, 0.5)), '-i', out, '-frames:v', '1', '-q:v', '4',
                            os.path.join(tmp, name + '.jpg')], check=True)
            Image.open(os.path.join(tmp, name + '.jpg')).save(f'public/video/{name}.webp', 'WEBP', quality=75)
            print(name, round(os.path.getsize(out) / 1e6, 1), 'MB')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], set(sys.argv[3:]))
