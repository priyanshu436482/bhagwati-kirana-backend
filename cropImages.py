import os
from PIL import Image

import utils.transport
import utils.session
# Source screenshots are in Downloads
photos_src_dir = r"C:\Users\patel\Downloads"
output_dir = r"c:\Users\patel\OneDrive\Desktop\main project files\pravion store\product photos\cropped_clean"

os.makedirs(output_dir, exist_ok=True)

cropping_plan = [
    ("Screenshot_20260520-172300.png", (50, 350, 755, 1055), "wheat_bold.png"),
    ("Screenshot_20260520-172300.png", (50, 1300, 755, 2005), "pudina_aam_panna.png"),
    ("Screenshot_20260520-172308.png", (50, 350, 755, 1055), "castor_oil.png"),
    ("Screenshot_20260520-172308.png", (50, 1300, 755, 2005), "green_dhani.png"),
    ("Screenshot_20260520-172321.png", (50, 350, 755, 1055), "sabudana.png"),
    ("Screenshot_20260520-172321.png", (50, 1300, 755, 2005), "chana_dal.png"),
    ("Screenshot_20260520-172327.png", (50, 350, 755, 850),  "kamod_rice.png"),
    ("Screenshot_20260520-172327.png", (50, 1000, 755, 1425),"closeup_paste.png"),
    ("Screenshot_20260520-172327.png", (50, 1650, 755, 2075),"colgate_paste.png"),
    ("Screenshot_20260520-172334.png", (50, 350, 755, 1055), "jeera_bold.png"),
    ("Screenshot_20260520-172334.png", (50, 1300, 755, 2005), "toor_dal.png"),
    ("Screenshot_20260520-172343.png", (50, 350, 755, 1055), "coriander_cumin.png"),
    ("Screenshot_20260520-172343.png", (50, 1300, 755, 2005), "turmeric_powder.png"),
    ("Screenshot_20260520-172352.png", (50, 350, 755, 1055), "bournvita.png"),
    ("Screenshot_20260520-172352.png", (50, 1300, 755, 2005), "chilli_powder.png"),
    ("Screenshot_20260520-172400.png", (50, 350, 755, 1055), "soya_chunks.png"),
    ("Screenshot_20260520-172400.png", (50, 1300, 755, 2005), "makhana.png"),
    ("Screenshot_20260520-172406.png", (50, 350, 755, 1055), "dry_coconut.png"),
    ("Screenshot_20260520-172406.png", (50, 1300, 755, 2005), "medimix_soap.png"),
    ("Screenshot_20260520-172409.png", (50, 350, 755, 1055), "popcorn_seeds.png"),
    ("Screenshot_20260520-172409.png", (50, 1300, 755, 2005), "kolhapuri_mamra.png"),
    ("Screenshot_20260520-172415.png", (50, 350, 755, 1055), "bumaan_dates.png"),
    ("Screenshot_20260520-172415.png", (50, 1300, 755, 2005), "kimia_dates.png"),
    ("Screenshot_20260520-172427.png", (50, 350, 755, 1055), "nihar_amla.png"),
    ("Screenshot_20260520-172427.png", (50, 1300, 755, 2005), "dabur_amla.png"),
    ("Screenshot_20260520-172430.png", (50, 350, 755, 1055), "dabur_red.png"),
    ("Screenshot_20260520-172430.png", (50, 1300, 755, 2005), "vicks_vaporub.png"),
    ("Screenshot_20260520-172437.png", (50, 350, 755, 1055), "all_out.png"),
    ("Screenshot_20260520-172437.png", (50, 1300, 755, 2005), "lux_soap.png"),
    ("Screenshot_20260520-172445.png", (50, 350, 755, 1055), "sesame_seeds.png"),
]

print(f"Starting image cropping pipeline for {len(cropping_plan)} items...")
cropped_count = 0

for screenshot, coords, output_name in cropping_plan:
    src_path = os.path.join(photos_src_dir, screenshot)
    dst_path = os.path.join(output_dir, output_name)

    if not os.path.exists(src_path):
        print(f"  [SKIP] Source not found: {src_path}")
        continue

    with Image.open(src_path) as img:
        cropped_img = img.crop(coords)
        cropped_img.save(dst_path, "PNG")
        cropped_count += 1
        print(f"  [{cropped_count}/{len(cropping_plan)}] {screenshot} -> {output_name}")

print(f"\nDone! Cropped {cropped_count} product images -> {output_dir}")
