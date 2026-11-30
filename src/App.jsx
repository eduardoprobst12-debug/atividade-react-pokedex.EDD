import React, { useState, useEffect } from "react";

// Mapa de cores para cada tipo de Pokémon
const coresPorTipo = {
  fire: { fundo: "#FDDFDF", destaque: "#EE8130" },
  water: { fundo: "#DEF3FD", destaque: "#6390F0" },
  grass: { fundo: "#DEFDE0", destaque: "#7AC74C" },
  electric: { fundo: "#FCF7DE", destaque: "#F7D02C" },
  ice: { fundo: "#E0F5FF", destaque: "#96D9D6" },
  fighting: { fundo: "#E6E0D4", destaque: "#C22E28" },
  poison: { fundo: "#F3E5F5", destaque: "#A33EA1" },
  ground: { fundo: "#F4E7DA", destaque: "#E2BF65" },
  flying: { fundo: "#F5F5F5", destaque: "#A98FF3" },
  psychic: { fundo: "#FCE4EC", destaque: "#F95587" },
  bug: { fundo: "#F8D5A3", destaque: "#A6B91A" },
  rock: { fundo: "#D5D5D4", destaque: "#B6A136" },
  ghost: { fundo: "#EDE7F6", destaque: "#735797" },
  dragon: { fundo: "#97B3E6", destaque: "#6F35FC" },
  dark: { fundo: "#D3D3D3", destaque: "#705746" },
  steel: { fundo: "#F4F4F4", destaque: "#B7B7CE" },
  fairy: { fundo: "#FCEAFF", destaque: "#D685AD" },
  normal: { fundo: "#F5F5F5", destaque: "#A8A77A" },
};

export default function App() {
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!busca) return;

    setCarregando(true);
    setErro("");
    setPokemon(null);

    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Pokémon não encontrado");
        }
        return resposta.json();
      })
      .then((dados) => {
        setPokemon(dados);
      })
      .catch(() => {
        setErro("Pokémon não encontrado. Tente novamente.");
        setPokemon(null);
      })
      .finally(() => {
        setCarregando(false);
      });
  }, [busca]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const termo = nome.trim().toLowerCase();
    if (!termo) return;
    setBusca(termo);
  };

  // Descobre o tipo principal para definir a cor do card
  const tipoPrincipal = pokemon ? pokemon.types[0].type.name : "normal";
  const temaCard = coresPorTipo[tipoPrincipal] || coresPorTipo.normal;

  // Pega a arte oficial em alta definição (ou usa o sprite padrão como reserva)
  const imagemPokemon = pokemon
    ? pokemon.sprites.other["official-artwork"].front_default ||
      pokemon.sprites.front_default
    : "";

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "40px auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        textAlign: "center",
        padding: "24px",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h1 style={{ color: "#2c3e50", marginBottom: "20px", fontSize: "28px" }}>
        Minha Pokédex
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "15px",
        }}
      >
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome ou ID (ex: charizard)"
          style={{
            padding: "12px",
            fontSize: "15px",
            borderRadius: "10px",
            border: "2px solid #e0e0e0",
            flex: 1,
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#e63946",
            color: "#ffffff",
            border: "none",
            borderRadius: "10px",
            padding: "12px 18px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "15px",
            boxShadow: "0 4px 10px rgba(230, 57, 70, 0.3)",
          }}
        >
          Buscar
        </button>
      </form>

      {carregando && (
        <p style={{ color: "#0066cc", fontWeight: "bold", marginTop: "20px" }}>
          Buscando dados na Pokédex...
        </p>
      )}

      {erro && (
        <div
          style={{
            backgroundColor: "#ffe6e6",
            color: "#cc0000",
            padding: "12px",
            borderRadius: "10px",
            fontWeight: "bold",
            marginTop: "20px",
          }}
        >
          {erro}
        </div>
      )}

      {pokemon && (
        <div
          style={{
            background: `linear-gradient(180deg, ${temaCard.destaque} 0%, ${temaCard.fundo} 45%, #ffffff 100%)`,
            borderRadius: "18px",
            padding: "24px",
            marginTop: "24px",
            boxShadow: `0 12px 24px ${temaCard.destaque}40`,
            border: `2px solid ${temaCard.destaque}50`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Número da Pokédex no canto superior */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.75)",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "14px",
                color: "#333",
                fontWeight: "bold",
              }}
            >
              #{String(pokemon.id).padStart(3, "0")}
            </span>
          </div>

          {/* Círculo branco translúcido atrás da imagem */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              borderRadius: "50%",
              width: "160px",
              height: "160px",
              margin: "10px auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={imagemPokemon}
              alt={pokemon.name}
              style={{
                width: "150px",
                height: "150px",
                filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.2))",
              }}
            />
          </div>

          {/* Nome do Pokémon */}
          <h2
            style={{
              textTransform: "capitalize",
              margin: "12px 0 8px 0",
              color: "#1d2d35",
              fontSize: "26px",
              letterSpacing: "0.5px",
            }}
          >
            {pokemon.name}
          </h2>

          {/* Badges coloridas para cada tipo */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "20px",
            }}
          >
            {pokemon.types.map((t) => {
              const corBadge =
                coresPorTipo[t.type.name]?.destaque || "#777777";
              return (
                <span
                  key={t.type.name}
                  style={{
                    backgroundColor: corBadge,
                    color: "#ffffff",
                    padding: "5px 14px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                  }}
                >
                  {t.type.name}
                </span>
              );
            })}
          </div>

          {/* Caixa de medidas (Altura e Peso) */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              backgroundColor: "rgba(255, 255, 255, 0.85)",
              padding: "12px",
              borderRadius: "12px",
              fontSize: "14px",
              color: "#333",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div>
              <div style={{ color: "#777", fontSize: "12px", marginBottom: "2px" }}>
                ALTURA
              </div>
              <strong style={{ fontSize: "16px" }}>
                {pokemon.height / 10} m
              </strong>
            </div>

            <div style={{ width: "1px", backgroundColor: "#e0e0e0" }} />

            <div>
              <div style={{ color: "#777", fontSize: "12px", marginBottom: "2px" }}>
                PESO
              </div>
              <strong style={{ fontSize: "16px" }}>
                {pokemon.weight / 10} kg
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}