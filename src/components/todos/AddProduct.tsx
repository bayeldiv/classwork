import { useState } from "react";
import { usePostQuery } from "../../app/crud/CrudTodo";

const AddProduct = () => {
  const { mutateAsync: postQuery } = usePostQuery();
  const [message, setMessage] = useState<string>("");
  const [author, setAuthor] = useState<string>("");

  const handleCreateQuery = async () => {
    console.log({ message, author });
    await postQuery({
      message,
      author,
    });
  };
  console.log({ message, author });

  return (
    <div className="container">
      <div className="add">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          placeholder="Enter message"
        />
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          type="text"
          placeholder="Enter author"
        />
        <button onClick={handleCreateQuery}>Next</button>
      </div>
    </div>
  );
};

export default AddProduct;
