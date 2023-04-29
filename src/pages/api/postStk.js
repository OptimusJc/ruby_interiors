import createToken from "./createToken";
// import globalPayment from "./globalPayment";
const axios = require("axios");

const postStk = async (req, res, ...args) => {
	console.log(req.body);
	let token = req.body[0].token;
	let amount = req.body[0].amount;
	let contact = req.body[0].contact;

	const shortCode = 174379;
	const passkey =
		"bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919";
	const url = "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest";

	const date = new Date();
	const timestamp =
		date.getFullYear() +
		("0" + (date.getMonth() + 1)).slice(-2) +
		("0" + date.getDate()).slice(-2) +
		("0" + date.getHours()).slice(-2) +
		("0" + date.getMinutes()).slice(-2) +
		("0" + date.getSeconds()).slice(-2);
	const password = new Buffer.from(shortCode + passkey + timestamp).toString(
		"base64"
	);

	const data = {
		BusinessShortCode: shortCode,
		Password: password,
		Timestamp: timestamp,
		TransactionType: "CustomerPayBillOnline",
		Amount: amount,
		PartyA: contact,
		PartyB: 174379,
		PhoneNumber: contact,
		CallBackURL: "https://mydomain.com/path",
		AccountReference: "Mpesa Test",
		TransactionDesc: "Testing stk push",
	};

	// console.log(data);

	await axios
		.post(url, data, {
			headers: {
				authorization: `Bearer ${token}`,
			},
		})
		.then((data) => {
			console.log("data.data", data.data);
			res.status(200).json(data.data);
		})
		.catch((err) => {
			console.log(err);
			res.status(400).json(err.message);
		});
};

export default postStk;
