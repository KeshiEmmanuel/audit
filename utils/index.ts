"use server";
import axios from "axios";

interface WaveResponse {
  status: {
    success: boolean;
    httpstatuscode: number;
  };
  statistics: {
    pagetitle: string;
    pageurl: string;
    time: number;
    creditsremaining: number;
    allitemcount: number;
    totalelements: number;
    waveurl: string;
  };
  categories: {
    error: { description: string; count: number };
    contrast: { description: string; count: number };
    alert: { description: string; count: number };
    feature: { description: string; count: number };
    structure: { description: string; count: number };
    aria: { description: string; count: number };
  };
}
export async function scanWebsiteWave(url: string) {
  // :  Promise<WaveResponse>
  try {
    const fullUrl = url.startsWith("http") ? url : `https://${url}`;
    console.log(
      "WAVE API Key:",
      process.env.WAVE_API_KEY ? "Loaded ✅" : "Missing ❌",
    );

    const response = await axios.get("http://wave.webaim.org/api/request", {
      params: {
        key: process.env.WAVE_API_KEY as string,
        url: fullUrl,
        format: "json",
      },
      timeout: 30000,
    });
    return response.data;
  } catch (error) {
    console.error("WAVE API Error:", error);
    throw new Error("Failed to scan website. Please try again.");
  }
}

const airtableBaseID = process.env.AIRTABLE_BASE_ID;
const airtablePersonalToken = process.env.AIRTABLE_PERSONAL_TOKEN;

export const handleAddToWaitList = async (data: any) => {
  const url = `https://api.airtable.com/v0/${airtableBaseID}/tblVrTurvBxXFzgzL`;
  console.log(airtableBaseID);
  console.log(airtablePersonalToken);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${airtablePersonalToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      records: [
        {
          fields: {
            "email address": data.emailAddress,
            "Website URL": data.WebsiteURL,
            "business type": data.businessType,
            "Full Name": data.FullName,
            "Signup date": new Date().toISOString().split("T")[0],
          },
        },
      ],
    }),
  });

  return await response.json();
};



