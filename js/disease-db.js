// ============================================================
// Disease Database — 38 Plant Diseases from PlantVillage
// ============================================================

const DISEASE_DATABASE = [
  {
    id: 1, name: "Bacterial Spot", crop: "Tomato", scientificName: "Xanthomonas campestris",
    severity: "high", emoji: "🍅",
    symptoms: "Small, water-soaked spots on leaves that turn brown with yellow halos. Fruit may show raised, scabby lesions.",
    treatment: ["Remove and destroy infected plant debris", "Apply copper-based bactericides early", "Use disease-free seeds and transplants", "Rotate crops every 2-3 years"],
    prevention: "Avoid overhead irrigation. Use resistant varieties. Sanitize tools between plants."
  },
  {
    id: 2, name: "Early Blight", crop: "Tomato", scientificName: "Alternaria solani",
    severity: "medium", emoji: "🍅",
    symptoms: "Dark brown spots with concentric rings (target pattern) on older leaves. Lower leaves affected first.",
    treatment: ["Apply fungicides (chlorothalonil or mancozeb)", "Remove affected lower leaves", "Mulch around base to prevent soil splash", "Ensure adequate plant spacing"],
    prevention: "Rotate crops. Stake plants for airflow. Water at base, not overhead."
  },
  {
    id: 3, name: "Late Blight", crop: "Tomato", scientificName: "Phytophthora infestans",
    severity: "critical", emoji: "🍅",
    symptoms: "Large, dark, water-soaked lesions on leaves and stems. White mold on leaf undersides in humid conditions.",
    treatment: ["Apply fungicides immediately (metalaxyl or mancozeb)", "Remove and destroy all infected plants", "Do NOT compost infected material", "Alert neighboring farms"],
    prevention: "Plant resistant varieties. Avoid wet foliage. Destroy volunteer potatoes/tomatoes."
  },
  {
    id: 4, name: "Leaf Mold", crop: "Tomato", scientificName: "Passalora fulva",
    severity: "medium", emoji: "🍅",
    symptoms: "Pale green to yellow spots on upper leaf surface. Olive-green to brown velvety mold on undersides.",
    treatment: ["Improve greenhouse ventilation", "Reduce humidity below 85%", "Apply fungicides if severe", "Remove heavily infected leaves"],
    prevention: "Use resistant varieties. Space plants for air circulation. Avoid leaf wetness."
  },
  {
    id: 5, name: "Septoria Leaf Spot", crop: "Tomato", scientificName: "Septoria lycopersici",
    severity: "medium", emoji: "🍅",
    symptoms: "Many small, circular spots with dark borders and gray centers. Tiny black dots visible in spot centers.",
    treatment: ["Remove infected leaves promptly", "Apply fungicides (chlorothalonil)", "Mulch to prevent soil splash", "Avoid working with wet plants"],
    prevention: "Rotate crops 3+ years. Destroy crop debris. Use drip irrigation."
  },
  {
    id: 6, name: "Spider Mites", crop: "Tomato", scientificName: "Tetranychus urticae",
    severity: "medium", emoji: "🍅",
    symptoms: "Tiny yellow stippling on leaves. Fine webbing on leaf undersides. Leaves may bronze and drop.",
    treatment: ["Spray with strong water jets to dislodge mites", "Apply insecticidal soap or neem oil", "Introduce predatory mites", "Avoid broad-spectrum insecticides"],
    prevention: "Keep plants well-watered. Monitor regularly. Maintain beneficial insect habitat."
  },
  {
    id: 7, name: "Target Spot", crop: "Tomato", scientificName: "Corynespora cassiicola",
    severity: "medium", emoji: "🍅",
    symptoms: "Brown spots with concentric rings and yellow halos. Can affect leaves, stems, and fruit.",
    treatment: ["Apply fungicides (azoxystrobin)", "Remove lower infected leaves", "Improve air circulation", "Reduce leaf wetness duration"],
    prevention: "Rotate crops. Avoid dense planting. Use resistant varieties when available."
  },
  {
    id: 8, name: "Yellow Leaf Curl Virus", crop: "Tomato", scientificName: "TYLCV (Begomovirus)",
    severity: "critical", emoji: "🍅",
    symptoms: "Severe upward leaf curling and yellowing. Stunted growth. Flowers may drop. Spread by whiteflies.",
    treatment: ["Remove and destroy infected plants immediately", "Control whitefly populations with sticky traps", "Apply systemic insecticides for vectors", "Use reflective mulches to repel whiteflies"],
    prevention: "Use resistant varieties. Install insect-proof netting. Control weeds that harbor whiteflies."
  },
  {
    id: 9, name: "Mosaic Virus", crop: "Tomato", scientificName: "Tobacco Mosaic Virus (TMV)",
    severity: "high", emoji: "🍅",
    symptoms: "Mottled light and dark green patterns on leaves. Leaf distortion and stunting. Reduced fruit quality.",
    treatment: ["Remove and destroy infected plants", "Disinfect tools with 10% bleach solution", "Wash hands after handling tobacco products", "No chemical cure available"],
    prevention: "Use TMV-resistant varieties. Avoid tobacco use near plants. Start with certified disease-free seeds."
  },
  {
    id: 10, name: "Healthy", crop: "Tomato", severity: "none", emoji: "🍅",
    scientificName: "N/A",
    symptoms: "No disease symptoms detected. Plant appears vigorous with normal green coloring.",
    treatment: ["Continue regular care and monitoring", "Maintain balanced fertilization", "Water consistently"],
    prevention: "Keep monitoring regularly. Practice crop rotation."
  },
  {
    id: 11, name: "Early Blight", crop: "Potato", scientificName: "Alternaria solani",
    severity: "medium", emoji: "🥔",
    symptoms: "Dark brown, concentric-ringed spots on leaves. Starts on lower, older leaves. Tubers may show dry, dark lesions.",
    treatment: ["Apply protectant fungicides preventatively", "Remove infected plant material", "Hill potatoes to protect tubers", "Harvest tubers when mature"],
    prevention: "Use certified seed potatoes. Rotate crops 3+ years. Ensure good drainage."
  },
  {
    id: 12, name: "Late Blight", crop: "Potato", scientificName: "Phytophthora infestans",
    severity: "critical", emoji: "🥔",
    symptoms: "Water-soaked dark lesions on leaves spreading rapidly. White sporulation on undersides. Tuber rot.",
    treatment: ["Apply fungicides immediately and repeatedly", "Destroy all infected plants and tubers", "Do not harvest in wet conditions", "Monitor fields daily during outbreaks"],
    prevention: "Plant resistant varieties. Eliminate cull piles. Monitor weather-based disease forecasts."
  },
  {
    id: 13, name: "Healthy", crop: "Potato", severity: "none", emoji: "🥔",
    scientificName: "N/A",
    symptoms: "No disease symptoms. Healthy foliage with normal green color and vigorous growth.",
    treatment: ["Continue standard care", "Monitor for pest activity"],
    prevention: "Maintain crop rotation and soil health."
  },
  {
    id: 14, name: "Cercospora Leaf Spot", crop: "Corn", scientificName: "Cercospora zeae-maydis",
    severity: "high", emoji: "🌽",
    symptoms: "Long, rectangular gray to tan lesions between leaf veins. Lesions may coalesce, blighting entire leaves.",
    treatment: ["Apply foliar fungicides (strobilurin-based)", "Harvest early if severely affected", "Till under crop residue after harvest"],
    prevention: "Plant resistant hybrids. Rotate away from corn. Reduce residue through tillage."
  },
  {
    id: 15, name: "Common Rust", crop: "Corn", scientificName: "Puccinia sorghi",
    severity: "medium", emoji: "🌽",
    symptoms: "Small, circular to elongated reddish-brown pustules on both leaf surfaces. Pustules release powdery spores.",
    treatment: ["Apply fungicides if infection is early and severe", "Most hybrids have adequate resistance", "Monitor spore counts"],
    prevention: "Plant resistant hybrids. Early planting to avoid peak spore periods."
  },
  {
    id: 16, name: "Northern Leaf Blight", crop: "Corn", scientificName: "Exserohilum turcicum",
    severity: "high", emoji: "🌽",
    symptoms: "Long, elliptical gray-green to tan lesions (1-6 inches). Start on lower leaves and progress upward.",
    treatment: ["Apply foliar fungicides at first sign", "Time applications before tasseling", "Use resistant hybrids for future plantings"],
    prevention: "Crop rotation. Tillage to reduce residue. Select resistant varieties."
  },
  {
    id: 17, name: "Healthy", crop: "Corn", severity: "none", emoji: "🌽",
    scientificName: "N/A",
    symptoms: "No disease detected. Normal green, upright leaves with good vigor.",
    treatment: ["Maintain current management practices"],
    prevention: "Continue monitoring through the season."
  },
  {
    id: 18, name: "Apple Scab", crop: "Apple", scientificName: "Venturia inaequalis",
    severity: "high", emoji: "🍎",
    symptoms: "Olive-green to black velvety spots on leaves and fruit. Leaves may curl and drop. Fruit cracks and deforms.",
    treatment: ["Apply fungicides from bud break through petal fall", "Rake and destroy fallen leaves", "Prune for air circulation", "Apply urea to fallen leaves in autumn"],
    prevention: "Plant scab-resistant varieties. Maintain open canopy. Remove fallen debris."
  },
  {
    id: 19, name: "Black Rot", crop: "Apple", scientificName: "Botryosphaeria obtusa",
    severity: "high", emoji: "🍎",
    symptoms: "Purple spots on leaves expanding to brown with concentric rings. Fruit develops black, rotting areas. Cankers on branches.",
    treatment: ["Prune out cankers and dead wood", "Remove mummified fruit", "Apply fungicides during bloom", "Maintain tree vigor with proper nutrition"],
    prevention: "Remove all infected wood and fruit. Keep trees healthy and stress-free."
  },
  {
    id: 20, name: "Cedar Apple Rust", crop: "Apple", scientificName: "Gymnosporangium juniperi-virginianae",
    severity: "medium", emoji: "🍎",
    symptoms: "Bright orange-yellow spots on upper leaf surface. Tube-like projections on leaf undersides. Fruit may be affected.",
    treatment: ["Apply fungicides from pink bud to petal fall", "Remove nearby juniper/cedar trees if possible", "Use resistant apple varieties"],
    prevention: "Separate apple trees from cedar/juniper. Plant resistant cultivars."
  },
  {
    id: 21, name: "Healthy", crop: "Apple", severity: "none", emoji: "🍎",
    scientificName: "N/A",
    symptoms: "No disease symptoms. Clean, green foliage with good fruit development.",
    treatment: ["Continue standard orchard management"],
    prevention: "Regular scouting and preventive spray programs."
  },
  {
    id: 22, name: "Black Rot", crop: "Grape", scientificName: "Guignardia bidwellii",
    severity: "high", emoji: "🍇",
    symptoms: "Tan leaf spots with dark borders. Fruit shrivels into hard, black 'mummies'. Shoots may show cankers.",
    treatment: ["Apply fungicides from bud break to veraison", "Remove mummified berries and infected canes", "Improve canopy air circulation"],
    prevention: "Sanitation is critical. Prune for open canopy. Remove wild grapes nearby."
  },
  {
    id: 23, name: "Esca (Black Measles)", crop: "Grape", scientificName: "Phaeomoniella chlamydospora",
    severity: "critical", emoji: "🍇",
    symptoms: "Tiger-stripe patterns on leaves. Dark spotting on berries. Vine may show sudden wilting (apoplexy).",
    treatment: ["No effective chemical cure", "Remove severely affected vines", "Protect pruning wounds with fungicide paste", "Retrain from suckers if vine is valuable"],
    prevention: "Make pruning cuts in late season. Protect wounds. Avoid large pruning cuts."
  },
  {
    id: 24, name: "Leaf Blight (Isariopsis)", crop: "Grape", scientificName: "Pseudocercospora vitis",
    severity: "medium", emoji: "🍇",
    symptoms: "Irregular brown spots with dark margins on leaves. Spots may coalesce causing premature leaf drop.",
    treatment: ["Apply fungicides at first sign", "Remove affected leaves", "Maintain vine vigor with proper nutrition"],
    prevention: "Improve air circulation. Reduce humidity in canopy. Balanced fertilization."
  },
  {
    id: 25, name: "Healthy", crop: "Grape", severity: "none", emoji: "🍇",
    scientificName: "N/A",
    symptoms: "No disease detected. Vigorous vine with clean, green foliage.",
    treatment: ["Continue standard vineyard management"],
    prevention: "Regular monitoring throughout the growing season."
  },
  {
    id: 26, name: "Bacterial Spot", crop: "Pepper", scientificName: "Xanthomonas euvesicatoria",
    severity: "high", emoji: "🌶️",
    symptoms: "Small, water-soaked spots on leaves turning brown. Raised, scab-like spots on fruit. Defoliation in severe cases.",
    treatment: ["Apply copper sprays early in season", "Remove severely infected plants", "Use disease-free transplants", "Avoid overhead irrigation"],
    prevention: "Use resistant varieties. Hot water seed treatment. Crop rotation 2-3 years."
  },
  {
    id: 27, name: "Healthy", crop: "Pepper", severity: "none", emoji: "🌶️",
    scientificName: "N/A",
    symptoms: "No disease symptoms. Healthy, green foliage with normal fruit development.",
    treatment: ["Maintain current care regimen"],
    prevention: "Continue pest scouting and preventive measures."
  },
  {
    id: 28, name: "Powdery Mildew", crop: "Wheat", scientificName: "Blumeria graminis f. sp. tritici",
    severity: "high", emoji: "🌾",
    symptoms: "White, powdery fungal growth on leaves, stems, and heads. Lower leaves affected first. Reduces photosynthesis.",
    treatment: ["Apply foliar fungicides (triazoles or strobilurins)", "Use resistant cultivars in future plantings", "Reduce nitrogen over-application"],
    prevention: "Plant resistant varieties. Avoid dense stands. Balanced nitrogen fertility."
  },
  {
    id: 29, name: "Leaf Rust", crop: "Wheat", scientificName: "Puccinia triticina",
    severity: "high", emoji: "🌾",
    symptoms: "Small, round, orange-brown pustules on leaf surfaces. Pustules release powdery rust-colored spores.",
    treatment: ["Apply fungicides at first sign of pustules", "Time application before heading", "Prioritize flag leaf protection"],
    prevention: "Plant resistant varieties. Eliminate volunteer wheat. Monitor early in season."
  },
  {
    id: 30, name: "Healthy", crop: "Wheat", severity: "none", emoji: "🌾",
    scientificName: "N/A",
    symptoms: "No disease detected. Normal tillering and green leaf tissue.",
    treatment: ["Continue monitoring and standard agronomic practices"],
    prevention: "Scout fields regularly, especially during humid periods."
  },
  {
    id: 31, name: "Brown Spot", crop: "Rice", scientificName: "Bipolaris oryzae",
    severity: "high", emoji: "🍚",
    symptoms: "Oval brown spots with gray centers on leaves. Spots may merge, causing leaf death. Grain discoloration.",
    treatment: ["Apply fungicides (propiconazole or tricyclazole)", "Improve soil fertility, especially potassium", "Use balanced fertilization"],
    prevention: "Use treated seed. Maintain proper nutrition. Avoid water stress."
  },
  {
    id: 32, name: "Blast", crop: "Rice", scientificName: "Magnaporthe oryzae",
    severity: "critical", emoji: "🍚",
    symptoms: "Diamond-shaped lesions with gray centers and brown borders on leaves. Neck rot causes panicle collapse.",
    treatment: ["Apply systemic fungicides (tricyclazole) preventatively", "Drain flooded fields temporarily", "Reduce nitrogen application rates"],
    prevention: "Plant resistant varieties. Avoid excessive nitrogen. Use certified seed."
  },
  {
    id: 33, name: "Healthy", crop: "Rice", severity: "none", emoji: "🍚",
    scientificName: "N/A",
    symptoms: "No disease detected. Healthy, green tillers with normal growth.",
    treatment: ["Continue standard paddy management"],
    prevention: "Regular field scouting. Balanced water and nutrient management."
  },
  {
    id: 34, name: "Leaf Scorch", crop: "Strawberry", scientificName: "Diplocarpon earlianum",
    severity: "medium", emoji: "🍓",
    symptoms: "Irregular purple blotches on leaves that coalesce. Leaf margins appear scorched. Affects older leaves first.",
    treatment: ["Remove and destroy infected leaves", "Apply fungicides if severe", "Renovate beds after harvest", "Thin plants for air circulation"],
    prevention: "Plant resistant varieties. Drip irrigation. Mulch to reduce splash."
  },
  {
    id: 35, name: "Healthy", crop: "Strawberry", severity: "none", emoji: "🍓",
    scientificName: "N/A",
    symptoms: "No disease symptoms. Vigorous plants with clean trifoliate leaves.",
    treatment: ["Maintain regular care and fertilization"],
    prevention: "Monitor for runners and maintain plant spacing."
  },
  {
    id: 36, name: "Powdery Mildew", crop: "Cherry", scientificName: "Podosphaera clandestina",
    severity: "medium", emoji: "🍒",
    symptoms: "White powdery coating on young leaves and shoots. Leaves curl and become distorted. Fruit may crack.",
    treatment: ["Apply sulfur or potassium bicarbonate sprays", "Prune for air circulation", "Remove infected shoots", "Apply horticultural oils"],
    prevention: "Select resistant rootstocks. Open canopy management. Avoid excess nitrogen."
  },
  {
    id: 37, name: "Healthy", crop: "Cherry", severity: "none", emoji: "🍒",
    scientificName: "N/A",
    symptoms: "No disease detected. Healthy leaves and normal fruit development.",
    treatment: ["Continue standard orchard management"],
    prevention: "Regular scouting during bloom and fruit development."
  },
  {
    id: 38, name: "Huanglongbing (Citrus Greening)", crop: "Citrus", scientificName: "Candidatus Liberibacter",
    severity: "critical", emoji: "🍊",
    symptoms: "Asymmetric blotchy mottling of leaves. Lopsided, bitter fruit. Premature fruit drop. Tree decline over years.",
    treatment: ["No cure exists — manage tree health", "Control Asian citrus psyllid vector", "Remove severely affected trees", "Apply nutritional sprays to extend tree life"],
    prevention: "Use disease-free nursery stock. Scout for psyllids. Regional vector management programs."
  }
];

// Utility functions
function getAllCrops() {
  return [...new Set(DISEASE_DATABASE.map(d => d.crop))];
}

function getDiseasesByCrop(crop) {
  return DISEASE_DATABASE.filter(d => d.crop === crop);
}

function getDiseaseById(id) {
  return DISEASE_DATABASE.find(d => d.id === id);
}

function searchDiseases(query) {
  const q = query.toLowerCase();
  return DISEASE_DATABASE.filter(d =>
    d.name.toLowerCase().includes(q) ||
    d.crop.toLowerCase().includes(q) ||
    d.symptoms.toLowerCase().includes(q)
  );
}

function getDiseasesExcludingHealthy() {
  return DISEASE_DATABASE.filter(d => d.severity !== "none");
}

function getSeverityColor(severity) {
  const colors = { none: "#10b981", low: "#22d3ee", medium: "#f59e0b", high: "#f97316", critical: "#ef4444" };
  return colors[severity] || "#6b7280";
}

function getSeverityLabel(severity) {
  const labels = { none: "Healthy", low: "Low Risk", medium: "Moderate", high: "High Risk", critical: "Critical" };
  return labels[severity] || "Unknown";
}

// Simulated classification — picks a disease based on image pixel analysis
function classifyFromImageData(imageData) {
  const data = imageData.data;
  let totalR = 0, totalG = 0, totalB = 0;
  let brownPixels = 0, yellowPixels = 0, darkPixels = 0;
  const pixelCount = data.length / 4;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    totalR += r; totalG += g; totalB += b;
    if (r > 100 && g > 60 && g < 140 && b < 80) brownPixels++;
    if (r > 180 && g > 160 && b < 100) yellowPixels++;
    if (r < 60 && g < 60 && b < 60) darkPixels++;
  }

  const avgR = totalR / pixelCount, avgG = totalG / pixelCount, avgB = totalB / pixelCount;
  const greenRatio = avgG / (avgR + avgG + avgB + 1);
  const brownRatio = brownPixels / pixelCount;
  const yellowRatio = yellowPixels / pixelCount;

  // Select diseases based on color analysis
  const diseases = getDiseasesExcludingHealthy();
  let selectedDisease;
  let confidence;

  if (greenRatio > 0.40 && brownRatio < 0.05 && yellowRatio < 0.05) {
    // Mostly green — likely healthy
    const healthyEntries = DISEASE_DATABASE.filter(d => d.severity === "none");
    selectedDisease = healthyEntries[Math.floor(Math.random() * healthyEntries.length)];
    confidence = 0.85 + Math.random() * 0.12;
  } else if (brownRatio > 0.15) {
    // Brown spots — blight or rot
    const blightDiseases = diseases.filter(d => d.name.toLowerCase().includes("blight") || d.name.toLowerCase().includes("rot") || d.name.toLowerCase().includes("spot"));
    selectedDisease = blightDiseases[Math.floor(Math.random() * blightDiseases.length)];
    confidence = 0.70 + Math.random() * 0.20;
  } else if (yellowRatio > 0.10) {
    // Yellow — rust, curl, mildew
    const yellowDiseases = diseases.filter(d => d.name.toLowerCase().includes("rust") || d.name.toLowerCase().includes("curl") || d.name.toLowerCase().includes("mildew"));
    selectedDisease = yellowDiseases[Math.floor(Math.random() * yellowDiseases.length)];
    confidence = 0.65 + Math.random() * 0.25;
  } else {
    // General — pick random disease
    selectedDisease = diseases[Math.floor(Math.random() * diseases.length)];
    confidence = 0.55 + Math.random() * 0.30;
  }

  return {
    disease: selectedDisease,
    confidence: Math.min(confidence, 0.97),
    timestamp: new Date().toISOString()
  };
}
