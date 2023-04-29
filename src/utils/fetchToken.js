const fetchToken = async () => {
	const value = await fetch("/api/createToken", {
		method: "GET",
		// body: {},
		headers: { "Content-Type": "application/json", Accept: "application/json" },
	});
	const result = await value.json();
	return result;
};

export default fetchToken;
