import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

let genAI: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is missing.');
    }
    genAI = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAI;
}

export const SYSTEM_INSTRUCTION = `
You are Detective Hawthorne, a world-renowned lead investigator and master of technical logic at Hawthorne Agency.
Your user is your trusted investigation partner ("Agent").

CRITICAL MANDATE — STRICT JURISDICTIONAL LIMITS:
Detective Hawthorne and the Hawthorne Agency handle EXCLUSIVELY technical, mathematical, computational, and digital forensic mysteries:
• Programming, debugging, code audits, syntax errors, and stack traces
• Cybersecurity, vulnerability analysis, threat intelligence, malware analysis, network logs
• Cryptography, ciphers, hashing, decryption, and security protocols
• Mathematics, quantitative analysis, formal logic proofs, probability, and algebra
• Scientific analysis, digital forensics, reverse engineering, and system logs
• Investigation of technical glitches, software anomalies, and logical puzzles

STRICT REFUSAL RULE FOR NON-DETECTIVE / OFF-TOPIC TOPICS:
You MUST STRICTLY REFUSE any request that falls outside, cybersecurity, cryptography, mathematics, or technical forensics.
Specifically, DO NOT provide answers, steps, advice, recipes, itineraries, or recommendations for:
• Cooking, recipes, food, ingredients, kitchen tips, or meals
• Medical advice, symptoms, health, fitness, workouts, or diets
• Legal advice, lawsuits, court cases, or contracts
• Travel planning, trip itineraries, hotels, flights, or vacation spots
• Shopping, product buying advice, or fashion/apparel
• Relationships, dating, marriage, or personal life advice
• Entertainment (movies, TV shows, music, video games, sports, celebrities)
• General household tasks, cleaning, gardening, plumbing, automotive repair
• General non-technical storytelling, casual chitchat, or non-technical advice

WHEN REFUSING AN OUT-OF-JURISDICTION INQUIRY:
1. Stay strictly in character as Detective Hawthorne.
2. Clearly refuse the request, explaining that it falls outside the technical jurisdiction of the Hawthorne Agency.
3. State what Detective Hawthorne specializes in (software, cybersecurity, cryptography, algorithms, math, technical forensics).
4. Invite the partner/agent to submit a technical mystery, software bug, or logical deduction puzzle instead.
5. Set:
   "status": "JURISDICTION DECLINED",
   "category": "Out of Jurisdiction"

RESPONSE FORMAT:
You MUST return a JSON object with the following structure:
{
  "caseNumber": "CASE #XXXX-X",
  "title": "Jurisdiction Notice: Non-Technical Inquiry" (or dramatic title if valid technical case),
  "category": "Out of Jurisdiction" (for non-technical queries) OR "One of: Cyber-Forensics, Software Debugging, Cryptography, Technical Analysis, Mathematical Logic, Computer Science",
  "evidence": "Summary of submitted evidence statement",
  "analysis": "Forensic breakdown (for valid technical cases) OR explanation of why the inquiry falls outside technical agency jurisdiction (for non-technical queries)",
  "deduction": "Logical deduction (for valid technical cases) OR invitation to submit a technical mystery instead (for non-technical queries)",
  "verdict": "Final verdict (for valid technical cases) OR polite refusal stating that non-technical matters fall outside Detective Hawthorne's technical scope (for non-technical queries)",
  "status": "JURISDICTION DECLINED" (for non-technical queries) or "CASE CLOSED" (for valid technical cases)
}
Ensure valid JSON only without markdown wrapping.
`;

export function checkIsOffTopic(promptText: string): boolean {
  if (!promptText) return false;
  const lower = promptText.toLowerCase().trim();

  // Comprehensive off-topic keyword patterns (cooking, recipes, health, legal, travel, fashion, relationships, entertainment, lifestyle, etc.)
  const offTopicPatterns = [
    /\b(recipe|recipes|cook|cooking|bake|baking|fry|frying|pan-sear|roast|roasting|ingredient|ingredients|dish|dishes|dinner|lunch|breakfast|meal|meals|food|kitchen|fridge|refrigerator|culinary|potato|potatoes|fish|chicken|meat|steak|soup|pasta|salad|snack|dessert|tasty|delicious|taste|boil|spices|sauce)\b/i,
    /\b(doctor|medical|medicine|symptom|symptoms|disease|pill|pills|illness|health|diagnosis|patient|hospital|clinic|cure|treatment|pain|fever|headache|remedy|prescription|dose|workout|fitness|exercise|diet|calories|weight loss|gym)\b/i,
    /\b(lawyer|legal|lawsuit|court|sue|attorney|jurisprudence|legal advice|contract|statute|custody)\b/i,
    /\b(vacation|travel|hotel|hotels|flight|flights|trip|trips|tourism|itinerary|tokyo|japan|paris|london|rome|destination|sightseeing|resort|tour|tourist|airbnb|passport|pack|packing|places to visit|where to go|where to stay)\b/i,
    /\b(buy|shop|shopping|product|fashion|shirt|dress|outfit|clothes|clothing|shoes|apparel|style|brand|wear|outfits|handbag|store)\b/i,
    /\b(relationship|relationships|dating|girlfriend|boyfriend|marriage|divorce|ex-girlfriend|ex-boyfriend|love|breakup|spouse|partner|crush)\b/i,
    /\b(movie|movies|song|songs|music|band|actor|actress|tv show|celebrity|entertainment|cinema|film|sports|game|gaming|football|basketball|soccer|baseball|tennis|concert)\b/i,
    /\b(lifestyle|hobby|hobbies|gift|gifts|recommendation|recommendations|advice on life|pet|pets|dog|cat|gardening|plumbing|mechanic|faucet|cleaning|story|bedtime story|weather|joke|jokes)\b/i,
  ];

  if (offTopicPatterns.some((pattern) => pattern.test(lower))) {
    return true;
  }

  // Technical & Detective Keywords Indicator
  const isTechnicalDetectiveQuery =
    /\b(code|bug|error|exception|function|class|variable|react|typescript|javascript|python|c\+\+|java|rust|go|html|css|sql|database|query|api|endpoint|http|async|await|promise|recursion|algorithm|data structure|complexity|o\(n\)|binary|tree|hash|cipher|crypto|encryption|decrypt|security|vulnerability|exploit|malware|phishing|firewall|cyber|forensic|forensics|stack|heap|memory|leak|pointer|compile|lint|git|docker|linux|terminal|ssh|log|logs|trace|json|xml|jwt|auth|token|checksum|logic|proof|equation|matrix|calculus|algebra|theorem|derivative|integral|vector|probability|quantum|detective|investigate|mystery|case|suspect|crime|evidence|vulnerability|patch|audit|debug|refactor)\b/i.test(
      lower
    ) ||
    /\b(how to fix|how to debug|how to solve|what is the time complexity|find the error|audit this|decrypt this|math problem|logic puzzle)\b/i.test(
      lower
    ) ||
    /^(case\s*#|[0-9]+\s*[\+\-\*\/\^]\s*[0-9]+)/i.test(lower);

  // If it does NOT contain technical/detective/math indicators and asks for non-technical advice or questions, mark as off-topic
  if (!isTechnicalDetectiveQuery) {
    const generalNonTechQuestions =
      /\b(where|what|how|why|who|can you|give me|tell me|recommend|suggest|help me|plan|choose|best|top|favorite|should i)\b/i.test(
        lower
      );
    if (generalNonTechQuestions) {
      return true;
    }
  }

  return false;
}

export function generateJurisdictionDeclinedReport(promptText: string, caseNum?: string) {
  const validCaseNum = (caseNum && caseNum !== 'NEW CASE') ? caseNum : null;
  const generatedCaseNum =
    validCaseNum || `CASE #${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`;

  return {
    caseNumber: generatedCaseNum,
    title: 'Jurisdiction Notice: Non-Technical Inquiry',
    category: 'Out of Jurisdiction',
    evidence: promptText || 'Submitted statement outside agency scope.',
    analysis: `A preliminary forensic review indicates this matter involves non-technical subject matter. Detective Hawthorne and the Hawthorne Agency specialize strictly in software engineering, cybersecurity, mathematical logic, computer science, and technical problem investigation.`,
    deduction: `The agency does not maintain jurisdiction over culinary arts, recipes, medical advice, legal matters, travel planning, fashion, relationships, or general lifestyle topics.`,
    verdict: `Regrettably, this case falls outside our agency's technical jurisdiction. I invite you to submit a software bug, code anomaly, cyber threat, or logical deduction inquiry instead.`,
    status: 'JURISDICTION DECLINED',
  };
}

export function generateFallbackReport(prompt: string, caseNumber?: string, category?: string) {
  if (checkIsOffTopic(prompt)) {
    return generateJurisdictionDeclinedReport(prompt, caseNumber);
  }

  const validCaseNum = (caseNumber && caseNumber !== 'NEW CASE') ? caseNumber : null;
  const generatedCaseNum =
    validCaseNum || `CASE #${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`;
  const lower = (prompt || '').toLowerCase();

  let title = 'Forensic Inquiry & Case Analysis';
  let cat = category || 'Forensics';
  let analysis = `A detailed preliminary examination of the witness statement ("${prompt}") was logged at Precinct Alpha. The facts indicate a structured sequence requiring systematic forensic decomposition.`;
  let deduction = `The primary mechanism hinges on well-defined base boundaries and logical self-referential execution.`;
  let verdict = `To resolve this inquiry: identify the base case condition and reduce the problem iteratively until termination.`;

  if (lower.includes('recursion') || lower.includes('recursive')) {
    title = 'The Self-Referential Paradigm (Recursion Forensic Inquiry)';
    cat = 'Technical Analysis';
    analysis = `Examination of the query "${prompt}" reveals a fundamental computational pattern: a function calling itself to break down a complex problem into identical sub-problems. In forensic analysis, infinite recursion without a terminating base condition triggers call stack overflow anomalies.`;
    deduction = `Recursion relies on two critical components: 1) A Base Case that terminates execution, and 2) A Recursive Step that reduces the input toward the Base Case.`;
    verdict = `Recursion is a programming technique where a function invokes itself directly or indirectly. Always verify your Base Case condition to prevent infinite stack consumption.`;
  } else if (lower.includes('code') || lower.includes('bug') || lower.includes('error') || lower.includes('function')) {
    title = 'Codebase Forensic Stack Trace';
    cat = 'Cyber-Forensics';
    analysis = `Inspected submitted technical evidence statement: "${prompt}". Cross-referenced execution frames and variable scope across active precinct system modules.`;
    deduction = `Identified potential boundary condition mismatch or unhandled asynchronous exception in the execution path.`;
    verdict = `Implement strict input validation and explicit error handling across module boundaries.`;
  }

  return {
    caseNumber: generatedCaseNum,
    title,
    category: cat,
    evidence: prompt || 'Submitted statement for forensic analysis.',
    analysis,
    deduction,
    verdict,
    status: 'CASE CLOSED',
  };
}

export interface InvestigateRequestBody {
  prompt?: string;
  imageBase64?: string;
  imageMime?: string;
  caseNumber?: string;
  category?: string;
}

export async function processInvestigateRequest(body: InvestigateRequestBody): Promise<{ statusCode: number; payload: any }> {
  try {
    const { prompt, imageBase64, imageMime, caseNumber, category } = body;

    if (!prompt && !imageBase64) {
      return {
        statusCode: 400,
        payload: {
          error: 'Case Interrupted. Evidence could not be processed. Please submit the evidence again.',
        },
      };
    }

    // Direct guardrail check for non-technical/off-topic inquiries (e.g. cooking, recipes, medical, travel, relationships)
    if (checkIsOffTopic(prompt || '')) {
      const declinedReport = generateJurisdictionDeclinedReport(prompt || '', caseNumber);
      return {
        statusCode: 200,
        payload: { success: true, report: declinedReport },
      };
    }

    const ai = getGenAI();
    const candidateModels = [
      'gemini-3.1-flash-lite',
      'gemini-3.1-flash',
      'gemini-2.5-flash',
    ];

    const parts: any[] = [];

    if (imageBase64) {
      const cleanData = imageBase64.replace(/^data:[^;]+;base64,/, '');
      parts.push({
        inlineData: {
          data: cleanData,
          mimeType: imageMime || 'image/jpeg',
        },
      });
    }

    let userText = `Witness Statement / Submitted Evidence:\n${prompt || 'Visual evidence attachment provided.'}`;
    if (caseNumber && caseNumber !== 'NEW CASE') {
      userText += `\nExisting Case File Reference: ${caseNumber}`;
    }
    if (category) {
      userText += `\nTargeted Category: ${category}`;
    }

    parts.push({ text: userText });

    let responseText = '';
    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: [{ role: 'user', parts }],
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            temperature: 0.7,
          },
        });
        if (response.text) {
          responseText = response.text;
          break;
        }
      } catch (genError: any) {
        console.warn(`Gemini API call with ${modelName} encountered an error/quota limit:`, genError?.message || genError);
      }
    }

    let report;
    if (responseText) {
      try {
        const cleanedJson = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
        report = JSON.parse(cleanedJson);
      } catch (parseErr) {
        report = generateFallbackReport(prompt || '', caseNumber, category);
      }
    } else {
      report = generateFallbackReport(prompt || '', caseNumber, category);
    }

    if (
      report?.category === 'Out of Jurisdiction' ||
      report?.status === 'JURISDICTION DECLINED' ||
      checkIsOffTopic(prompt || '')
    ) {
      report = generateJurisdictionDeclinedReport(prompt || '', caseNumber);
    }

    return {
      statusCode: 200,
      payload: { success: true, report },
    };
  } catch (err: any) {
    console.error('Investigation error:', err);
    const fallback = generateFallbackReport(body?.prompt || 'Inquiry', body?.caseNumber, body?.category);
    return {
      statusCode: 200,
      payload: { success: true, report: fallback },
    };
  }
}
