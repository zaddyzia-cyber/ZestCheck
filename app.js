
function interpretColor(filmType, r, g, b) {
  // Convert RGB to HSV for better color classification
  let hsv = rgbToHsv(r, g, b);
  let h = hsv[0], s = hsv[1], v = hsv[2];

  if (filmType === "anthocyanin") {
    if ((h < 30 || h > 330) && s > 0.3 && v > 0.3) {
      return "Fresh (Red/Pink, Acidic)";
    } else if (h >= 260 && h <= 300 && s > 0.2) {
      return "Moderately Fresh (Purple, Neutral)";
    } else if (h >= 60 && h <= 120 && s > 0.2) {
      return "Spoiled (Greenish-Yellow, Alkaline)";
    } else if (v > 0.9 && s < 0.1) {
      return "Spoiled (Colorless, Very Alkaline)";
    } else {
      return "Uncertain";
    }
  }

  if (filmType === "curcumin") {
    if (h >= 40 && h <= 60 && s > 0.3) {
      return "Fresh (Yellow, Acidic/Neutral)";
    } else if ((h >= 15 && h <= 30) && s > 0.4) {
      return "Spoiled (Orange-Red, Alkaline)";
    } else if (v > 0.9 && s < 0.1) {
      return "Spoiled (Colorless, Very Alkaline)";
    } else {
      return "Uncertain";
    }
  }

  return "Uncertain";
}
