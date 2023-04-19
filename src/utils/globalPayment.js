// const globalPayment = () => {
// 	let url = "https://tinypesa.com/api/v1/express/initialize";

// 	fetch(url, {
// 		// body: `amount=${amount}&msisdn=${msisdn}&account_no=${accountNumber}`,
// 		body: "amount=50&msisdn=0769535344&account_no=200",

// 		headers: {
// 			Apikey: "erwyuweoyf",
// 			"Content-Type": "application/x-www-form-urlencoded",
// 		},
// 		method: "POST",
// 	});
// };
// globalPayment();

// // export default globalPayment;

const axios = require("axios");

const globalPayment = async () => {
	let token;

	const createToken = async (req, res, next) => {
		const secret = "lYOZdBc6x0Jiim2O";
		const consumer = "9PRGCNJbCBcz33rdwMOFaWR1XJBRFS0p";
		const auth = new Buffer.from(`${consumer}:${secret}`).toString("base64");
		const tokenData = await axios.get(
			"https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
			{
				headers: {
					authorization: `Basic ${auth}`,
				},
			}
		);
		const returnedToken = await tokenData.data.access_token;

		return returnedToken;
	};

	// token = await createToken();
	// console.log(token);

	const postStk = async (req, res) => {
		const shortCode = 8070196;
		const phone = "769535344";
		const amount = 1;
		const passkey =
			"bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919";
		const url =
			"https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest";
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
			PartyA: shortCode,
			PartyB: `254${phone}`,
			PhoneNumber: `254${phone}`,
			CallBackURL: "https://mydomain.com/path",
			AccountReference: "Mpesa Test",
			TransactionDesc: "Testing stk push",
		};

		const resPost = await axios.post(url, data, {
			headers: {
				authorization: `Bearer c6egTrIUWLLRcOeLInRkF76UescM`,
			},
		});
		const dataPost = await resPost;
		// .then((data) => {
		// 	// console.log(data);
		// 	console.log("inside the resolve promise");
		// 	// res.status(200).json(data.data);
		// })
		// .catch((err) => {
		// 	console.log(err);
		// 	// res.status(400).json(err.message);
		// });

		console.log(dataPost);
		return dataPost;
	};

	postStk();
};

globalPayment();
