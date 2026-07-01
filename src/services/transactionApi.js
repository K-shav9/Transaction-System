import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:4002/api/v1/transaction",
});

export const createTransaction = (data) => {
    return API.post("/transaction", data);
};

export const getTransactions = () => {
    return API.get("/transactions");
};