import { useEffect, useState } from "react";
import AddTransactionModal from "./AddTransactionModal";
import { getTransactions } from "../services/transactionApi";
const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const fetchTransactions = async () => {
        try {
            const response = await getTransactions();

            setTransactions(
                response?.data?.data || []
            );
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    return (
        <>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "20px",
                }}
            >
                <h2>Office Transactions</h2>

                <button
                    onClick={() => setShowModal(true)}
                >
                    + Add Transaction
                </button>
            </div>

            <table
                border="1"
                cellPadding="10"
                width="100%"
            >
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Credit</th>
                        <th>Debit</th>
                        <th>Running Balance</th>
                    </tr>
                </thead>

                <tbody>
                    {transactions.length > 0 ? (
                        transactions.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    {new Date(
                                        item.transactionDate
                                    ).toLocaleDateString()}
                                </td>

                                <td>
                                    {item.description}
                                </td>

                                <td>
                                    {item.credit > 0
                                        ? item.credit
                                        : ""}
                                </td>

                                <td>
                                    {item.debit > 0
                                        ? item.debit
                                        : ""}
                                </td>

                                <td>
                                    {item.balance}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan="5"
                                align="center"
                            >
                                No Transactions Found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {showModal && (
                <AddTransactionModal
                    onClose={() =>
                        setShowModal(false)
                    }
                    refreshTransactions={
                        fetchTransactions
                    }
                />
            )}
        </>
    );
};

export default Transactions;