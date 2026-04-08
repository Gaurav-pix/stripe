const Stripe = require("stripe");
const stripe = new Stripe("sk_test_51TJWEg1AZprXj1misMxGojBmd8Ja7r1mDp7AE4qEIPX2AeOi7Db6kwUG7zCZkiwrdGIaH5VmPXcc634U9BUie2Dy00v7x0FZ7M");

exports.handler = async (event) => {
  const sessionId = event.queryStringParameters.session_id;

  if (!sessionId) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing session_id" }),
    };
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const isPaid =
      session.payment_status === "paid" || session.status === "complete";

    return {
      statusCode: 200,
      body: JSON.stringify({
        didPaymentComplete: isPaid,
        userId: session.client_reference_id,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};