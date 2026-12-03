import { useFetchSWR } from "../custom-hooks";

function FetchSWR() {
  const { data, loading, error } = useFetchSWR(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error.message}</h2>;

  return (
    <div>
      <ul>
        {data.slice(0, 10).map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default FetchSWR;
