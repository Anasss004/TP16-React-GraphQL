import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState('COURANT');

  const [saveCompte] = useMutation(SAVE_COMPTE, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await saveCompte({
        variables: {
          compte: {
            solde: parseFloat(solde),
            type,
          },
        },
      });

      setSolde('');
      setType('COURANT');

    } catch (error) {
      console.error('Erreur lors de la création du compte :', error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold mb-4">
        Créer un compte
      </h2>

      <label className="block mb-4">
        Solde :
        <input
          type="number"
          step="any"
          value={solde}
          onChange={(e) => setSolde(e.target.value)}
          required
          placeholder="Entrez le solde initial"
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
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </label>

      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded w-full"
      >
        Créer un compte
      </button>
    </form>
  );
};

export default CreateCompte;