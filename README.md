# Sorumatik EN Global GEO & Interactive Calculators

Discourse Theme Component for `en.sorumatik.co`:

- **13 Interactive Math & Unit Calculators** (auto-mounted on matching formula topics with `WebApplication` JSON-LD): Cylinder/Sphere/Cone/Cube/Pyramid/Rectangular Prism Volume, Circle/Rectangle/Parallelogram/Trapezoid/Square Area, US Cups ↔ Fluid Ounces, and Decimal → Simplified Fraction.
- **Indonesia GEO (`lang="id"` & `inLanguage: "id"`):** Auto-detects Universitas Terbuka (`Diskusi`/`Tugas`) topics and appends an internal link box to the Indonesian University Study Hub.
- **Hybrid `QAPage` Schema Cleanup:** Removes robots-blocked `/u/` author URLs for standard members, binds `Academic_Advisor` to `Organization` (`https://en.sorumatik.co/about`), and backfills missing `mainEntity.text`.
- **Mobile CLS Guard & Cross-domain `hreflang`:** Pure CSS Grid reservation for mobile ad outlets + `en`/`tr`/`x-default` `hreflang`.

## Install in Discourse (`en.sorumatik.co`)

1. Go to `https://en.sorumatik.co/admin/customize/components`
2. Click **Install → From a git repository**:
   `https://github.com/ozkanceng/discourse-sorumatik-en-geo.git`
3. Attach the component to the active `FKB Pro` theme.
