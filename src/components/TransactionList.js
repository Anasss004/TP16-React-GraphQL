import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

  if (loading) return <p>Chargement...</p>;

  if (error) return <p>Erreur : {error.message}</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">
        Liste des Transactions
      </h2>

      {data.allTransactions.map((transaction) => (
        <div
          key={transaction.id}
          className="border p-4 rounded mb-3"
        >
          <p>ID: {transaction.id}</p>
          <p>Type: {transaction.type}</p>
          <p>Montant: {transaction.montant}€</p>
          <p>
            Date: {new Date(transaction.date).toLocaleDateString()}
          </p>
          <p>Compte: {transaction.compte.id}</p>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;