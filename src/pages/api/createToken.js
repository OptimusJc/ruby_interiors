const axios = require("axios");

const createToken = (postStk) => {
  return async (req, res) => {
    const secret = "ALKHpXV3pdjFxcBk";
    const consumer = "XGpCgGNVLcI4ghDlLlywQpKBjfr6EvMX";
    const auth = new Buffer.from(`${consumer}:${secret}`).toString("base64");
    await axios
      .get(
        "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
        {
          headers: {
            authorization: `Basic ${auth}`,
          },
        }
      )
      .then((result) => {
        return postStk(req, res, result);
      })
      .catch((error) => {
        // Code from the Express middleware
        // console.log(error);
        res.status(400).json(error.message);
      });
  };
};

export default createToken;
