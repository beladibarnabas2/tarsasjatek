const API_URL = "http://192.168.3.20:3000/api/games";

const getGames = async () => {
    const response = await fetch(API_URL);
    return response.json();
}

const createGames = async (game) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(game)
    });
    return response.json();
}

const deleteGames = async (id) => {
    const response = await fetch(API_URL + "/" + id, {
        method: "DELETE"
    });
    return response.json();
}

export { getGames, createGames, deleteGames };