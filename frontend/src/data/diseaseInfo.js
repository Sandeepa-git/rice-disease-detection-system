const diseaseData = {
    "Bacterial Leaf Blight": {
        en: {
            name: "Bacterial Leaf Blight",
            description: "Caused by Xanthomonas oryzae pv. oryzae. Symptoms include water-soaked lesions moving from the leaf tip downwards, eventually turning yellow or straw-colored.",
            treatments: [
                "Use resistant rice varieties.",
                "Ensure balanced nitrogen fertilization (avoid excess).",
                "Keep fields clean of weeds and stubble.",
                "Drain the field if severe infection occurs.",
                "Apply copper-based fungicides if detected early."
            ]
        },
        si: {
            name: "බැක්ටීරියා කොළ අංගමාරය",
            description: "Xanthomonas oryzae pv. oryzae මගින් ඇතිවේ. කොළයේ අග සිට පහළට කහ හෝ පිදුරු පැහැති ලප ඇතිවීම මෙහි ලක්ෂණයි.",
            treatments: [
                "ප්‍රතිරෝධී වී ප්‍රභේද භාවිතා කරන්න.",
                "නයිට්‍රජන් පොහොර සමබරව යොදන්න (අධික භාවිතයෙන් වළකින්න).",
                "වල් පැලෑටි සහ ඉපැල් ඉවත් කර පිරිසිදුව තබාගන්න.",
                "දැඩි ආසාදනයක් නම් කුඹුරේ ජලය ඉවත් කරන්න.",
                "කලින් හඳුනාගත්තේ නම් තඹ අඩංගු දිලීර නාශක යොදන්න."
            ]
        }
    },
    "Brown Spot": {
        en: {
            name: "Brown Spot",
            description: "Fungal disease caused by Bipolaris oryzae. Characterized by oval-shaped brown spots with a grey or whitish center and a yellow halo.",
            treatments: [
                "Treat seeds with hot water (53-54°C) for 10-12 minutes before planting.",
                "Apply balanced fertilizers; potassium deficiency often worsens brown spot.",
                "Use fungicides like carbendazim or mancozeb.",
                "Remove crop residues after harvest.",
                "Practice proper water management."
            ]
        },
        si: {
            name: "දුඹුරු ලප රෝගය",
            description: "Bipolaris oryzae දිලීරය මගින් ඇතිවේ. අළු හෝ සුදු පැහැති මැදක් සහිත ඕවලාකාර දුඹුරු ලප සහ කහ පැහැති වළල්ලක් දැකිය හැක.",
            treatments: [
                "සිටුවීමට පෙර බීජ උණු වතුරෙන් (53-54°C) විනාඩි 10-12 ක් ප්‍රතිකාර කරන්න.",
                "පොටෑසියම් ඌනතාවය රෝගය උග්‍ර කරන නිසා සමබර පොහොර යොදන්න.",
                "කාබෙන්ඩසිම් හෝ මැන්කොසෙබ් වැනි දිලීර නාශක භාවිතා කරන්න.",
                "අස්වැන්න නෙළා ගත් පසු ඉපැල් ඉවත් කරන්න.",
                "නිසි ජල කළමනාකරණයක් පවත්වා ගන්න."
            ]
        }
    },
    "Leaf Blast": {
        en: {
            name: "Leaf Blast",
            description: "Caused by the fungus Magnaporthe oryzae. Lesions are diamond/spindle-shaped with white centers and reddish-brown borders.",
            treatments: [
                "Plant blast-resistant varieties.",
                "Avoid excessive nitrogen application.",
                "Maintain proper water depth in the field.",
                "Spray systemic fungicides like tricyclazole or isoprothiolane.",
                "Burn severe infected straw and stubble."
            ]
        },
        si: {
            name: "කොළ පාළුව (Leaf Blast)",
            description: "Magnaporthe oryzae දිලීරය මගින් ඇතිවේ. සුදු පැහැති මැදක් සහ රතු-දුඹුරු දාර සහිත දියමන්ති හැඩැති ලප ඇතිවේ.",
            treatments: [
                "පාළුවට ඔරොත්තු දෙන ප්‍රභේද වගා කරන්න.",
                "අධික නයිට්‍රජන් භාවිතයෙන් වළකින්න.",
                "කුඹුරේ නියමිත ජල මට්ටම පවත්වා ගන්න.",
                "ට්‍රයිසයික්ලසෝල් (Tricyclazole) වැනි දිලීර නාශක ඉසින්න.",
                "දැඩි ලෙස ආසාදිත පිදුරු සහ ඉපැල් පුළුස්සා දමන්න."
            ]
        }
    },
    "Leaf scald": {
        en: {
            name: "Leaf Scald",
            description: "Caused by Microdochium oryzae. Symptoms appear as zonate lesions starting at leaf tips or edges, alternating light and dark bands.",
            treatments: [
                "Use pathogen-free seeds.",
                "Apply nitrogen in varying splits; avoid overdose.",
                "Chemical control with benomyl, carbendazim, or thiophanate-methyl.",
                "Manage weed hosts nearby.",
                "Maintain field hygiene."
            ]
        },
        si: {
            name: "කොළ අංගමාරය (Leaf Scald)",
            description: "Microdochium oryzae මගින් ඇතිවේ. කොළ අග සිට හෝ දාරවලින් පටන් ගන්නා අඳුරු සහ ලා පැහැති තීරු මාරුවෙන් මාරුවට ඇතිවේ.",
            treatments: [
                "රෝග වලින් තොර බීජ භාවිතා කරන්න.",
                "නයිට්‍රජන් කොටස් වශයෙන් යොදන්න.",
                "කාබෙන්ඩසිම් හෝ බෙනොමිල් වැනි රසායනික පාලන ක්‍රම භාවිතා කරන්න.",
                "අවට ඇති වල් පැලෑටි පාලනය කරන්න.",
                "ක්ෂේත්‍රයේ පිරිසිදුකම පවත්වා ගන්න."
            ]
        }
    },
    "Sheath Blight": {
        en: {
            name: "Sheath Blight",
            description: "Fungal disease caused by Rhizoctonia solani. Lesions are oval or irregular, greenish-grey, usually starting on the lower leaf sheaths.",
            treatments: [
                "Use wider spacing between plants to reduce humidity.",
                "Apply fungicides such as azoxystrobin or validamycin.",
                "Destroy infected stubble and weeds.",
                "Avoid heavy nitrogen doses.",
                "Drain field at maximum tillering stage."
            ]
        },
        si: {
            name: "කොපු අංගමාරය",
            description: "Rhizoctonia solani දිලීරය මගින් ඇතිවේ. පහළ කොළ කොපු වල කොළ-අළු පැහැති ඕවලාකාර ලප ඇතිවේ.",
            treatments: [
                "ආර්ද්‍රතාවය අඩු කිරීමට පැල අතර පරතරය වැඩි කරන්න.",
                "Azoxystrobin හෝ Validamycin වැනි දිලීර නාශක යොදන්න.",
                "ආසාදිත ඉපැල් සහ වල් පැලෑටි විනාශ කරන්න.",
                "අධික නයිට්‍රජන් භාවිතය සීමා කරන්න.",
                "පඳුරු දමන අවධියේදී ජලය ඉවත් කරන්න."
            ]
        }
    },
    "Healthy Rice Leaf": {
        en: {
            name: "Healthy Rice Leaf",
            description: "The plant appears vigorous with uniform green leaves, no lesions, and no signs of wilting or discoloration.",
            treatments: [
                "Continue regular monitoring.",
                "Maintain standard water and nutrient management.",
                "Preventive care: Keep the field weed-free.",
                "No chemical treatment required."
            ]
        },
        si: {
            name: "නිරෝගී වී කොළ",
            description: "ශාකය නිරෝගීව, ඒකාකාරී කොළ පැහැයෙන් යුක්තව පවතී. ලප හෝ මැලවී යාමේ ලක්ෂණ නොමැත.",
            treatments: [
                "පරීක්ෂා කිරීම දිගටම කරගෙන යන්න.",
                "සාමාන්‍ය පරිදි ජලය සහ පොහොර කළමනාකරණය කරන්න.",
                "වැළැක්වීමේ පියවර: කුඹුර වල් පැලෑටි වලින් තොරව තබාගන්න.",
                "රසායනික ප්‍රතිකාර අවශ්‍ය නොවේ."
            ]
        }
    }
};

export default diseaseData;

