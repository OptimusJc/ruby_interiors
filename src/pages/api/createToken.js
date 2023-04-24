const axios = require("axios");

const createToken = (postStk) => {
  return async (req, res) => {
    const secret = "lYOZdBc6x0Jiim2O";
    const consumer = "9PRGCNJbCBcz33rdwMOFaWR1XJBRFS0p";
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
        // console.log(result.data.access_token);
        return postStk(req, res, result);
        console.log(req);
        //   next();
      })
      .catch((error) => {
        // Code from the Express middleware
        // console.log(error);
        res.status(400).json(error.message);
      });
  };
};

export default createToken;
