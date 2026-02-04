const USER_STATUS_ACTIVE = "active";
const MEMBERSHIP_PREMIUM = 1;

function calculateFinalAmount(data) {
  const finalAmount = data.total - data.discount;

  if (!isEligibleForDiscount(data)) {
    return finalAmount;
  }

  sendDiscountMessage(data.email);
  return finalAmount;
}

function isEligibleForDiscount(data) {
  return (
    data.status === USER_STATUS_ACTIVE &&
    data.membership === MEMBERSHIP_PREMIUM &&
    data.age >= 21 &&
    data.age <= 60
  );
}

function sendDiscountMessage(email) {
  console.log("Discount applied for", email);
}

// Run
const result = calculateFinalAmount({
  total: 2000,
  discount: 500,
  status: "active",
  membership: 1,
  age: 30,
  email: "user@mail.com"
});

console.log("Final Amount:", result);

