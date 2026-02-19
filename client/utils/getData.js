const BASE = "http://localhost:5000";
export async function getAllData() {
const res = await fetch(`${BASE}/terrorists`, {});
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Fetch failed");
  return data;
}

const data = await getAllData()
export default data