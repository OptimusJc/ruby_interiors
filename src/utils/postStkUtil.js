const postStkUtil = async (...args) => {
	const value = await fetch("/api/postStk", {
		method: "POST",
		body: JSON.stringify(args),
		headers: { "Content-Type": "application/json", Accept: "application/json" },
	});
	const result = await value.json();
	return result;
};

export default postStkUtil;
