import { GoogleGenAI, Type } from "@google/genai";
import { identifyMissingFields, determineRouting } from "./routing.service.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

/**
 * STRICT extraction schema (same as TS version)
 */
const extractionSchema = {
  type: Type.OBJECT,
  properties: {
    policy: {
      type: Type.OBJECT,
      properties: {
        policyNumber: { type: Type.STRING, nullable: true },
        policyHolderName: { type: Type.STRING, nullable: true },
        effectiveDate: { type: Type.STRING, nullable: true },
        expirationDate: { type: Type.STRING, nullable: true }
      }
    },

    incident: {
      type: Type.OBJECT,
      properties: {
        date: { type: Type.STRING, nullable: true },
        time: { type: Type.STRING, nullable: true },
        location: { type: Type.STRING, nullable: true },
        description: { type: Type.STRING, nullable: true }
      }
    },

    parties: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, nullable: true },
          role: { type: Type.STRING, nullable: true },
          contactPhone: { type: Type.STRING, nullable: true },
          contactEmail: { type: Type.STRING, nullable: true }
        }
      }
    },

    asset: {
      type: Type.OBJECT,
      properties: {
        assetType: { type: Type.STRING, nullable: true },
        assetId: { type: Type.STRING, nullable: true },
        estimatedDamage: { type: Type.NUMBER, nullable: true }
      }
    },

    claimType: { type: Type.STRING, nullable: true },
    initialEstimateAmount: { type: Type.NUMBER, nullable: true }
  }
};

export const processClaimDocument = async (input) => {
  const systemInstruction = `
You are an expert Insurance Claims Processor Agent.

Rules:
- Return null if a value is not explicitly present.
- Normalize dates to YYYY-MM-DD.
- Convert money values to numbers.
- Infer claimType from description if possible.
- initialEstimateAmount and asset.estimatedDamage may refer to the same value.
`;

  const contents =
    input.data
      ? {
          parts: [
            {
              inlineData: {
                mimeType: input.mimeType,
                data: input.data
              }
            },
            { text: "Analyze this document and extract claim data." }
          ]
        }
      : `Extract claim data from the following text:\n\n${input.text}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: extractionSchema,
      temperature: 0.1
    }
  });

  if (!response.text) {
    throw new Error("No data returned from Gemini");
  }

  const extracted = JSON.parse(response.text);

  const missingFields = identifyMissingFields(extracted);
  const routing = determineRouting(extracted, missingFields);

  return {
    extractedFields: extracted,
    missingFields,
    recommendedRoute: routing.route,
    reasoning: routing.reasoning
  };
};
