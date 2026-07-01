import { useState } from "react";
import { createTransaction } from "../services/transactionApi";

const AddTransactionModal = ({
    onClose,
    refreshTransactions,
}) => {
    const [formData, setFormData] = useState({
        transactionDate: "",
        transactionType: "CREDIT",
        amount: "",
        description: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const selectedDate = new Date(formData.transactionDate);
        const today = new Date();

        selectedDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        if (selectedDate > today) {
            alert("Future dates are not allowed.");
            return;
        }

        try {
            await createTransaction({
                transactionDate: formData.transactionDate,
                transactionType: formData.transactionType,
                amount: Number(formData.amount),
                description: formData.description,
            });

            await refreshTransactions();

            onClose();
        } catch (error) {
            console.error(error);

            alert(
                error?.response?.data?.message ||
                "Failed to save transaction"
            );
        }
    };


    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Add Transaction</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            name="transactionDate"
                            value={formData.transactionDate}
                            onChange={handleChange}
                            max={new Date().toISOString().split("T")[0]}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Transaction Type</label>

                        <select
                            name="transactionType"
                            value={formData.transactionType}
                            onChange={handleChange}
                        >
                            <option value="CREDIT">Credit</option>
                            <option value="DEBIT">Debit</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Amount</label>

                        <input
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-save"
                        >
                            Save Transaction
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTransactionModal;