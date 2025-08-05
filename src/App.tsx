import Header from "./components/header/Header";
import AddProduct from "./components/todos/AddProduct";
import ListProduct from "./components/todos/ListProduct";

const App = () => {
  return (
    <div>
      <Header />
      <AddProduct />
      <ListProduct />
    </div>
  );
};

export default App;
