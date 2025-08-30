const math = (a: number, b: number, sign: string): number | string => {
  if (sign === "+") {
    return a + b;
  } else if (sign === "-") {
    return a - b;
  } else if (sign === "/") {
    return a / b;
  } else if (sign === "*") {
    return a * b;
  } else {
    return "This is not an operator";
  }
};

export { math };
