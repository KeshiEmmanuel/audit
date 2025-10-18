const airtableBaseID = process.env.AIRTABLE_BASE_ID;
const airtablePersonalToken = process.env.AIRTABLE_PERSONAL_TOKEN;

const handleAddToWaitList = async (data: any) => {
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
