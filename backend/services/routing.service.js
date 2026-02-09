export const identifyMissingFields = (data) => {
  const missing = [];

  if (!data?.policy?.policyNumber) missing.push("Policy Number");
  if (!data?.incident?.date) missing.push("Incident Date");
  if (!data?.incident?.location) missing.push("Location");
  if (!data?.incident?.description) missing.push("Description");
  if (!data?.claimType) missing.push("Claim Type");

  if (
    data?.initialEstimateAmount == null &&
    data?.asset?.estimatedDamage == null
  ) {
    missing.push("Estimated Damage Amount");
  }

  return missing;
};

export const determineRouting = (data, missingFields) => {
  const desc = (data?.incident?.description || "").toLowerCase();
  const fraudKeywords = ["fraud", "staged", "inconsistent", "suspicious"];

  const fraudHit = fraudKeywords.find(k => desc.includes(k));
  if (fraudHit) {
    return {
      route: "Investigation Flag",
      reasoning: `Potential fraud keyword detected: ${fraudHit}.`
    };
  }

  if (
    data?.claimType?.toLowerCase().includes("injury") ||
    desc.includes("injury") ||
    desc.includes("hospital")
  ) {
    return {
      route: "Specialist Queue",
      reasoning: "Claim involves bodily injury requiring specialist review."
    };
  }

  if (missingFields.length > 0) {
    return {
      route: "Manual Review",
      reasoning: `Missing mandatory fields: ${missingFields.join(", ")}.`
    };
  }

  const amount =
    data?.initialEstimateAmount ||
    data?.asset?.estimatedDamage ||
    0;

  if (amount > 0 && amount < 25000) {
    return {
      route: "Fast-track",
      reasoning: `Estimated damage ($${amount.toLocaleString()}) is under threshold.`
    };
  }

  return {
    route: "Manual Review",
    reasoning: "Claim exceeds fast-track threshold or requires validation."
  };
};
