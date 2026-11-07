import fs from 'fs';

const filePath = 'src/components/cinematic/UnrollingParchment.jsx';
let content = fs.readFileSync(filePath, 'utf8');

// Replace borders and botanical sprigs to match Attachment 2
const oldBorders = `          {/* Outer Fine Golden Border Inset */}
          <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />

          {/* Inner Delicate Thin Border with Notched Corners */}
          <div className="absolute inset-3.5 sm:inset-5 border border-[#C3A56B]/20 rounded-lg pointer-events-none" />

          {/* Botanical Corner Sprigs */}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 pointer-events-none opacity-30 transform rotate-12 scale-80">
            <BotanicalCornerSprig className="w-14 h-14 sm:w-18 sm:h-18 text-[#A4B3A1]" />
          </div>
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 pointer-events-none opacity-30 transform -rotate-[165deg] scale-80">
            <BotanicalCornerSprig className="w-14 h-14 sm:w-18 sm:h-18 text-[#A4B3A1]" />
          </div>`;

const newBorders = `          {/* Outer Fine Golden Border Inset Matching Reference Card */}
          <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/35 rounded-2xl pointer-events-none" />

          {/* Botanical Corner Sprig (Top-Right only, matching Reference Card) */}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 pointer-events-none opacity-40 transform rotate-12 scale-85">
            <BotanicalCornerSprig className="w-14 h-14 sm:w-18 sm:h-18 text-[#A4B3A1]" />
          </div>`;

if (!content.includes(oldBorders)) {
  console.error('oldBorders not found');
} else {
  content = content.replace(oldBorders, newBorders);
  console.log('Replaced borders');
}

// Replace couple names & typography to use Pinyon Script & gold ampersand
const oldNamesRegex = /<h2[\s\S]*?fontFamily:\s*"'Tangerine', cursive"[\s\S]*?<\/h2>/;
const newNames = `<h2
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  textRendering: 'optimizeLegibility'
                }}
                className="text-[clamp(2.5rem,7.2vw,4.6rem)] leading-tight text-[#2D4A3E] font-normal whitespace-nowrap drop-shadow-xs inline-flex items-center justify-center tracking-normal select-none my-1"
              >
                <span className="text-[#2D4A3E]">Tanishq</span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 300
                  }}
                  className="text-[0.62em] text-[#C3A56B] mx-2 sm:mx-3.5 inline-block select-none"
                >
                  &amp;
                </span>
                <span className="text-[#2D4A3E]">Shivangee</span>
              </h2>`;

if (!oldNamesRegex.test(content)) {
  console.error('oldNames not found');
} else {
  content = content.replace(oldNamesRegex, newNames);
  console.log('Replaced couple names typography with Pinyon Script');
}

// Replace Lineage to be single row matching Attachment 2
const oldLineage = `<div
              style={{ opacity: prefersReducedMotion ? 1 : opacityLineage }}
              className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3 text-[9px] sm:text-[10.5px] font-cormorant uppercase tracking-[0.18em] text-[#657968] font-medium my-1.5"
            >
              <span>SON OF DR. NIDHI &amp; MR. MANISH BALUAPURI</span>
              <span className="hidden sm:inline text-[#C3A56B] select-none">•</span>
              <span>DAUGHTER OF MRS. SHWETA &amp; MR. TARUN KUSHWAH</span>
            </div>`;

// Check lineage with &bull; or •
const oldLineageRegex = /<motion\.div[\s\S]*?opacityLineage[\s\S]*?SON OF DR\. NIDHI[\s\S]*?<\/motion\.div>/;
const newLineage = `<motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityLineage }}
              className="flex flex-row items-center justify-center gap-1.5 sm:gap-3 text-[8.5px] xs:text-[9.5px] sm:text-[10.5px] font-cormorant uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#657968] font-medium my-1.5 whitespace-nowrap"
            >
              <span>SON OF DR. NIDHI &amp; MR. MANISH BALUAPURI</span>
              <span className="text-[#C3A56B] select-none">•</span>
              <span>DAUGHTER OF MRS. SHWETA &amp; MR. TARUN KUSHWAH</span>
            </motion.div>`;

if (!oldLineageRegex.test(content)) {
  console.error('oldLineage not found');
} else {
  content = content.replace(oldLineageRegex, newLineage);
  console.log('Replaced lineage layout');
}

// Replace Pill to be single row matching Attachment 2
const oldPillRegex = /<motion\.div[\s\S]*?opacityPill[\s\S]*?THE WATERSTONE RESORT, CHHINDWARA[\s\S]*?<\/motion\.div>/;
const newPill = `<motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityPill }}
              className="w-full max-w-md mt-2.5 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#EAE2D3]/90 border border-[#C3A56B]/40 text-[#343F35] shadow-2xs flex flex-row items-center justify-center gap-1.5 sm:gap-3 text-[9px] xs:text-[9.5px] sm:text-[11px] font-cormorant uppercase tracking-[0.14em] sm:tracking-[0.16em] whitespace-nowrap"
            >
              <div className="flex items-center justify-center gap-1.5 font-medium shrink-0">
                <Calendar className="w-3 h-3 text-[#B48A43] shrink-0" />
                <span>14TH – 15TH FEBRUARY 2027</span>
              </div>
              <span className="text-[#C3A56B] select-none">•</span>
              <div className="flex items-center justify-center gap-1.5 font-medium shrink-0 text-center">
                <MapPin className="w-3 h-3 text-[#41584C] shrink-0" />
                <span className="leading-tight font-medium">
                  THE WATERSTONE RESORT, CHHINDWARA
                </span>
              </div>
            </motion.div>`;

if (!oldPillRegex.test(content)) {
  console.error('oldPill not found');
} else {
  content = content.replace(oldPillRegex, newPill);
  console.log('Replaced pill badge layout');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated UnrollingParchment.jsx');

