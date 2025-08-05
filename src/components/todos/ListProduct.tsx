import { useGetQuery } from "../../app/crud/CrudTodo";

const ListProduct = () => {
  const { data, isLoading, error } = useGetQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  console.log(data);

  return (
    <div className="container">
      <div className="list">
        {data?.map((item, index) => (
          <div key={item._id ?? index} className="todo-card">
            <h3>{item.message}</h3>
            <p>Author: {item.author}</p>
            <p>Date: {item.datetime}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListProduct;
