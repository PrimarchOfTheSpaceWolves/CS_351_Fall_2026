// Helper (NOT exported): throws if the response is not ok,
// using the SERVER'S error message if there is one
async function checkResponse(response) {
    if (response.ok) return;

    let message = `Request failed (${response.status})`;
    try {
        const data = await response.json();
        if (data.error) message = data.error;
    } catch {
        // Body was not JSON; keep the generic message
    }
    throw new Error(message);
}

export async function getGuests(food) {
    let url = "/api/guests";
    if (food) {
        const query = new URLSearchParams({ food });
        url = url + "?" + query;
    }

    const response = await fetch(url);
    await checkResponse(response);
    return response.json();
}

export async function addGuest(guest) {
    const response = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(guest)
    });
    await checkResponse(response);
    return response.json();
}

export async function removeGuest(id) {
    const response = await fetch(`/api/guests/${id}`, { method: "DELETE" });
    await checkResponse(response);
    // 204 No Content -> nothing to parse
}
