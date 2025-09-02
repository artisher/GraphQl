import { gql, } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_CHARS = gql`
  query {
    characters(page: 1) {
      results { id name species gender status}
    }
  }
`;

export const RickAndMorty = () => {
  const { data, loading, error } = useQuery(GET_CHARS, {
    context: { api: "rick" }, 
  });

  if (loading) return <p>Loading Rick & Morty…</p>;
  if (error) return <p style={{ color: "red" }}>Rick error: {error.message}</p>;

  return (
    <div>
      <h1 className="text-center text-[42px] font-bold text-white mb-10">
        Rick and Morty actor
      </h1>
      <ul className="flex justify-center gap-33.5 flex-wrap">
        {data.characters.results.slice(0, 14).map((c: any) => (
          <li key={c.id} className="flex flex-col bg-blue-500 gap-3 p-3 rounded w-[150px] h-[180px] text-white">{c.name} — <small>{c.species}</small> <span>
            gender :  {c.gender}
          </span>
            <span>
              status: {c.status}
            </span>
          </li>
        ))}
      </ul>
    </div>


  );
};
