const axios = require("axios");

const createToken = async (req, res) => {
	const secret = "ALKHpXV3pdjFxcBk";
	const consumer = "XGpCgGNVLcI4ghDlLlywQpKBjfr6EvMX";
	const auth = new Buffer.from(`${consumer}:${secret}`).toString("base64");

	const token = await axios
		.get(
			"https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
			{
				headers: {
					authorization: `Basic ${auth}`,
				},
			}
		)
		.then((result) => {
			console.log("createToken string result", result.data.access_token);
			return result.data.access_token;
		})
		.catch((error) => {
			console.log(error);
		});

	// const token = await tokenRequest.json();
	res.status(200).json(token);
	console.log("CreateToken", token);
	// console.log("from createToken", res.status);
};

export default createToken;
