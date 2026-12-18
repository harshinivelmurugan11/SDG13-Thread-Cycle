/**
 * Rule-based recommendation engine to determine the best next step for a garment.
 */
window.ThreadCycle = window.ThreadCycle || {};

window.ThreadCycle.recommend = function (item) {
  const wantsSwap = item.intent === "swap";

  if (item.condition === "wearable") {
    if (wantsSwap) {
      return {
        action: "swap",
        why: "Your item is in wearable condition and you'd like something in return, so a community swap keeps it in use.",
        steps: [
          "Wash and fold the item",
          "Post it in the Community tab",
          "Meet at a swap point or arrange a handover"
        ]
      };
    }

    return {
      action: "donate",
      why: "Wearable clothes have the highest value when worn again. Donating is the lowest-impact way to extend their life.",
      steps: [
        "Wash and fold the item",
        "Pick a nearby charity from the list below",
        "Drop off or arrange a pickup"
      ]
    };
  }

  if (item.condition === "repairable") {
    return {
      action: "repair",
      why: "Small damage (zip, hem, button, seam) is usually cheap to fix and returns the garment to full use.",
      steps: [
        "Note what needs fixing",
        "Contact a nearby tailor below",
        "Wear it again, or donate it once repaired"
      ]
    };
  }

  const goodUpcycleMaterial =
    ["cotton", "denim", "wool"].includes(item.fabric) && item.size !== "small";

  if (goodUpcycleMaterial) {
    return {
      action: "upcycle",
      why: `Damaged ${item.fabric} with enough usable fabric can become bags, cushions or rugs. Makers actively look for it.`,
      steps: [
        "Wash and cut away worn areas",
        "Browse upcycle ideas, or hand it to a maker below",
        "Mark it as upcycled when done"
      ]
    };
  }

  return {
    action: "recycle",
    why: "This item is too worn or the fabric is too mixed or small to reuse, so textile recycling keeps it out of general waste.",
    steps: [
      "Keep it dry and clean",
      "Take it to a collection point below",
      "Confirm the drop-off to update your impact"
    ]
  };
};
