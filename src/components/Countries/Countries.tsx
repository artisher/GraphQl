import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";


const GET_COUNTRIES = gql`
query Countries_List {
countries {
code
name
emoji
}
}
`
export default function Countries() {

    const { data, loading, error } = useQuery(GET_COUNTRIES, {

        context: { api: "countries" },
    });
    if (loading) return <p>laoding countries ... </p>
    if (error) return <p className="text-red-500"> countries error {error.message}</p>
    return (
        <div className="mb-5">

            <h1 className="text-[42px] text-center mb-14.5 text-white font-bold">countries list</h1>
            <div className="flex">
                <ul className="flex gap-22 flex-wrap justify-center item">
                    {data.countries.slice(0, 20).map((c: any) => (
                        <li key={c.code} className="bg-purple-400 rounded text-white flex flex-col p-1.5 w-[100px] justify-center items-center">
                            <span className="mr-[10px]">tag: {c.emoji}</span>
                            <h1>
                                {c.name}
                            </h1>

                            <p> code :({c.code})</p>
                        </li>
                    ))};
                </ul>
            </div>

        </div>
    )


}