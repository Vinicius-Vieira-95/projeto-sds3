const sales = `http://localhost:8080/sales`;

export const environments = {
  production: false,
  findAll: `${sales}`,
  amountGroupBySeller: `${sales}/amount-by-seller`,
  successGroupBySeller: `${sales}/success-by-seller`
};

