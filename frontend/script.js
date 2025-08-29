document.getElementById("submitBtn").addEventListener("click", async () => {
  const n = parseInt(document.getElementById("nInput").value);
  const dataInput = document.getElementById("arrayInput").value;

  // Split textarea lines, trim, ignore empty lines
  const data = dataInput.split("\n").map(s => s.trim()).filter(s => s.length > 0);

  // Validate number of elements
  if (!n || data.length !== n) {
    alert(`Invalid input! Number of elements entered (${data.length}) does not match n (${n})`);
    return;
  }

  try {
    const res = await fetch("/bfhl", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ n, data })
    });

    const json = await res.json();
    document.getElementById("result").classList.remove("hidden");

    // Custom JSON stringifier to format arrays with elements on separate lines
    const customStringify = (obj, indent = 2) => {
      if (Array.isArray(obj)) {
        if (obj.length === 0) return '[]';
        const items = obj.map(item => 
          ' '.repeat(indent) + JSON.stringify(item)
        ).join(',\n');
        return `[\n${items}\n]`;
      }
      
      if (typeof obj === 'object' && obj !== null) {
        const entries = Object.entries(obj);
        if (entries.length === 0) return '{}';
        const props = entries.map(([key, value]) => {
          if (Array.isArray(value)) {
            return ' '.repeat(indent) + `"${key}": ${customStringify(value, indent + 2)}`;
          }
          return ' '.repeat(indent) + `"${key}": ${JSON.stringify(value)}`;
        }).join(',\n');
        return `{\n${props}\n}`;
      }
      
      return JSON.stringify(obj);
    };
    
    document.getElementById("response").textContent = customStringify(json, 2);

  } catch (err) {
    document.getElementById("result").classList.remove("hidden");
    document.getElementById("response").textContent = "Error: " + err.message;
  }
});
