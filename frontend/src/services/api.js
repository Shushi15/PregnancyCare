
const API_URL = "http://localhost:5000/api";

export async function getPregnancy() {
  const response = await fetch(`${API_URL}/pregnancy`);

  if (!response.ok) {
    throw new Error("Could not load pregnancy data");
  }

  return response.json();
}

export async function savePregnancy(lmpDate) {
  const response = await fetch(`${API_URL}/pregnancy`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ lmpDate })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not save pregnancy data");
  }

  return data;
}
