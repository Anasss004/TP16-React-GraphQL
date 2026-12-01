import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import {
  GET_ALL_COMPTES,
  GET_ALL_TRANSACTIONS
} from '../graphql/queries';

const TransactionForm = () => {
  const [compteId, setCompteId] = useState('');
  const [montant, setMontant] = useState('');
  const [type, setType] = useState('DEPOT');

  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  const [addTransaction] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [
      { query: GET_ALL_COMPTES },
      { query: GET_ALL_TRANSACTIONS },
    ],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addTransaction({
        variables: {
          transactionRequest: {
            compteId,
            montant: parseFloat(montant),
            type,
          },
        },
      });

      setCompteId('');
      setMontant('');
      setType('DEPOT');

    } catch (error) {
      console.error("Erreur lors de l'ajout de la transaction :", error);
    }
  };

  if (loading) return <p>Chargement...</p>;

  if (error) return <p>Erreur : {error.message}</p>;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold mb-4">
        Ajouter une transaction
      </h2>

      <label className="block mb-4">
        Compte :
        <select
          value={compteId}
          onChange={(e) => setCompteId(e.target.value)}
          required
          className="border rounded p-2 w-full"
        >
          <option value="">Sélectionner un compte</option>

          {data.allComptes.map((compte) => (
            <option key={compte.id} value={compte.id}>
              Compte {compte.id} - {compte.type}
            </option>
          ))}
        </select>
      </label>

      <label className="block mb-4">
        Montant :
        <input
          type="number"
          step="any"
          min="0.01"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
          placeholder="Entrez le montant"
          className="border rounded p-2 w-full"
        />
      </label>

      <label className="block mb-4">
        Type :
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className="border rounded p-2 w-full"
        >
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </label>

      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded w-full"
      >
        Ajouter une transaction
      </button>
    </form>
  );
};

export default TransactionForm;